import { isCompact } from './layout';
import { clamp01 } from './math';
import type { RenderContext } from './types';

type Rgb = readonly [number, number, number];
type MeshLine = { readonly k: number; readonly depth: number };

const DOT_BASE: Rgb = [80, 95, 140];
const DOT_BY_HEIGHT: Rgb = [45, 55, 65];
const DOT_BY_DEPTH: Rgb = [55, 60, 45];
const DOT_LIT_BASE = 0.4;
const DOT_LIT_GAIN = 0.55;
const DOT_ALPHA_BASE = 0.24;
const DOT_ALPHA_DEPTH = 0.34;
const DOT_ALPHA_MAJOR = 0.16;
const DOT_ALPHA_GAIN = 1.6;
const DOT_SIZE_BASE = 0.9;
const DOT_SIZE_DEPTH = 1.35;
const DOT_SIZE_MAJOR = 1.15;
const MAJOR_EVERY = 4;
const SHADE_BUCKETS: readonly [number, number, number] = [0.15, 0.5, 0.85];
const SHADE_LOW = 0.34;
const SHADE_HIGH = 0.67;

const HAZE_NEAR: Rgb = [21, 23, 27];
const HAZE_FAR: Rgb = [52, 58, 78];
const HAZE_CURVE = 1.15;
const HAZE_STRENGTH = 0.9;
const SKIRT_OVERHANG_X = 28;
const SKIRT_OVERHANG_Y = 14;
const MIN_FILL_ALPHA = 0.01;
const LAST_ROW_FADE = 8;

const SCAN_HALF_WIDTH = 0.06;
const GLOW_RGB = '157,184,255';
const GLOW_ALPHA = 0.95;
const GLOW_SIDE = 1.6;
const GLOW_OFFSET = 0.8;
const FALLING_RGB = '233,238,255';
const FALLING_ALPHA = 0.8;
const MIN_LANDED = 0.02;
const LANDED = 0.9;
const FALL_GROW = 6;
const FALL_SIZE_BASE = 0.9;
const FALL_SIZE_BOOST = 0.5;

const SHADOW_ROW = 0.72;
const SHADOW_COL_STRIDE = 4;
const SHADOW_OFFSET_Y = 0.06;
const SHADOW_MAX_Y = 0.88;
const SHADOW_SQUASH = 0.28;
const SHADOW_RADIUS = 0.4;
const SHADOW_INNER = 0.1;
const SHADOW_ALPHA = 0.35;

function channel(base: number, byHeight: number, byDepth: number, h: number, depth: number): number {
  return Math.round(base + byHeight * h + byDepth * depth);
}

function dotColor(elevT: number, depth: number, shade: number, major: boolean, alphaMul: number): string {
  const h = clamp01(elevT);
  const r = channel(DOT_BASE[0], DOT_BY_HEIGHT[0], DOT_BY_DEPTH[0], h, depth);
  const g = channel(DOT_BASE[1], DOT_BY_HEIGHT[1], DOT_BY_DEPTH[1], h, depth);
  const b = channel(DOT_BASE[2], DOT_BY_HEIGHT[2], DOT_BY_DEPTH[2], h, depth);
  const lit = DOT_LIT_BASE + DOT_LIT_GAIN * shade;
  const a = (DOT_ALPHA_BASE + DOT_ALPHA_DEPTH * depth + (major ? DOT_ALPHA_MAJOR : 0)) * lit * alphaMul;
  return `rgba(${r},${g},${b},${Math.min(1, a)})`;
}

function hazeFill(depth: number): string {
  const t = Math.pow(1 - clamp01(depth), HAZE_CURVE) * HAZE_STRENGTH;
  const r = Math.round(HAZE_NEAR[0] + (HAZE_FAR[0] - HAZE_NEAR[0]) * t);
  const g = Math.round(HAZE_NEAR[1] + (HAZE_FAR[1] - HAZE_NEAR[1]) * t);
  const b = Math.round(HAZE_NEAR[2] + (HAZE_FAR[2] - HAZE_NEAR[2]) * t);
  return `rgb(${r},${g},${b})`;
}

/** Catmull-Rom через кубические Безье: гладкий гребень по отсчётам. */
function ridgeCurve(ctx: CanvasRenderingContext2D, xs: Float32Array, ys: Float32Array, indices: readonly number[]) {
  const n = indices.length;
  if (n < 2) return;
  const at = (k: number) => indices[Math.max(0, Math.min(n - 1, k))] ?? 0;
  const px = (k: number) => xs[at(k)] ?? 0;
  const py = (k: number) => ys[at(k)] ?? 0;
  ctx.moveTo(px(0), py(0));
  for (let i = 0; i < n - 1; i++) {
    const x0 = px(i - 1);
    const y0 = py(i - 1);
    const x1 = px(i);
    const y1 = py(i);
    const x2 = px(i + 1);
    const y2 = py(i + 1);
    const x3 = px(i + 2);
    const y3 = py(i + 2);
    ctx.bezierCurveTo(x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6, x2 - (x3 - x1) / 6, y2 - (y3 - y1) / 6, x2, y2);
  }
}

function drawGroundShadow({ ctx, scene, buf, viewport }: RenderContext): void {
  const { rows, cols } = scene.grid;
  const { cssW, cssH } = viewport;
  const near = Math.min(rows - 1, Math.floor(rows * SHADOW_ROW));
  let cx = 0;
  let cy = 0;
  let n = 0;
  for (let c = 0; c < cols; c += SHADOW_COL_STRIDE) {
    const i = near * cols + c;
    cx += buf.sx[i] ?? 0;
    cy += buf.sy[i] ?? 0;
    n++;
  }
  if (!n) return;
  cx /= n;
  cy /= n;
  ctx.save();
  ctx.translate(cx, Math.min(cy + cssH * SHADOW_OFFSET_Y, cssH * SHADOW_MAX_Y));
  ctx.scale(1, SHADOW_SQUASH);
  const rad = Math.min(cssW, cssH) * SHADOW_RADIUS;
  const g = ctx.createRadialGradient(0, 0, rad * SHADOW_INNER, 0, 0, rad);
  g.addColorStop(0, `rgba(0,0,0,${SHADOW_ALPHA})`);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rad, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// линии идут поперёк взгляда; сортировка по глубине — алгоритм художника
function collectLines({ scene, buf }: RenderContext, byRows: boolean, colStride: number): MeshLine[] {
  const { rows, cols } = scene.grid;
  const lines: MeshLine[] = [];
  if (byRows) {
    for (let r = 0; r < rows; r++) lines.push({ k: r, depth: buf.depth[r * cols + (cols >> 1)] ?? 0 });
  } else {
    for (let c = 0; c < cols; c += colStride) lines.push({ k: c, depth: buf.depth[(rows >> 1) * cols + c] ?? 0 });
  }
  return lines.sort((a, b) => a.depth - b.depth);
}

function linePoints(rows: number, cols: number, k: number, byRows: boolean, colStride: number): number[] {
  const pts: number[] = [];
  if (!byRows) {
    for (let r = 0; r < rows; r++) pts.push(r * cols + k);
    return pts;
  }
  const lastC = cols - 1;
  for (let c = 0; c <= lastC; c += colStride) pts.push(k * cols + c);
  if (pts[pts.length - 1] !== k * cols + lastC) pts.push(k * cols + lastC);
  return pts;
}

function drawSkirt(rc: RenderContext, pts: readonly number[], depth: number, appear: number): void {
  const { ctx, buf, viewport, state } = rc;
  const i0 = pts[0] ?? 0;
  const i1 = pts[pts.length - 1] ?? 0;
  const bottom = viewport.cssH + SKIRT_OVERHANG_Y;
  ctx.beginPath();
  ridgeCurve(ctx, buf.sx, buf.sy, pts);
  ctx.lineTo((buf.sx[i1] ?? 0) + SKIRT_OVERHANG_X, bottom);
  ctx.lineTo((buf.sx[i0] ?? 0) - SKIRT_OVERHANG_X, bottom);
  ctx.closePath();
  ctx.globalAlpha = appear * state.fillAlpha;
  ctx.fillStyle = hazeFill(depth);
  ctx.fill();
  ctx.globalAlpha = 1;
}

type DotGroups = {
  readonly byShade: readonly [number[], number[], number[]];
  readonly glow: number[];
  readonly falling: number[];
};

function groupDots({ scene, buf }: RenderContext, pts: readonly number[], glowing: boolean): DotGroups {
  const groups: DotGroups = { byShade: [[], [], []], glow: [], falling: [] };
  for (const i of pts) {
    const landed = buf.land[i] ?? 0;
    if (landed < MIN_LANDED) continue;
    if (landed < LANDED) groups.falling.push(i);
    else if (glowing) groups.glow.push(i);
    else {
      const lit = scene.shade[i] ?? 0;
      groups.byShade[lit < SHADE_LOW ? 0 : lit < SHADE_HIGH ? 1 : 2].push(i);
    }
  }
  return groups;
}

function drawDots(rc: RenderContext, line: MeshLine, pts: readonly number[], rowT: number, appear: number): void {
  const { ctx, scene, buf, state } = rc;
  const major = line.k % MAJOR_EVERY === 0;
  const d = line.depth;
  let rowPeak = 0;
  for (const i of pts) {
    const h = scene.nh[i] ?? 0;
    if (h > rowPeak) rowPeak = h;
  }
  const size = (DOT_SIZE_BASE + DOT_SIZE_DEPTH * d) * (major ? DOT_SIZE_MAJOR : 1);
  const half = size / 2;
  const glowing = state.scanPos >= 0 && Math.abs(rowT - state.scanPos) < SCAN_HALF_WIDTH;
  const { byShade, glow, falling } = groupDots(rc, pts, glowing);

  byShade.forEach((ids, g) => {
    if (!ids.length) return;
    ctx.fillStyle = dotColor(rowPeak, d, SHADE_BUCKETS[g] ?? 0, major, appear * DOT_ALPHA_GAIN);
    ctx.beginPath();
    for (const i of ids) ctx.rect((buf.sx[i] ?? 0) - half, (buf.sy[i] ?? 0) - half, size, size);
    ctx.fill();
  });
  if (glow.length) {
    ctx.fillStyle = `rgba(${GLOW_RGB},${GLOW_ALPHA * appear})`;
    ctx.beginPath();
    const offset = size * GLOW_OFFSET;
    const side = size * GLOW_SIDE;
    for (const i of glow) ctx.rect((buf.sx[i] ?? 0) - offset, (buf.sy[i] ?? 0) - offset, side, side);
    ctx.fill();
  }
  if (falling.length) {
    ctx.fillStyle = `rgba(${FALLING_RGB},${FALLING_ALPHA * appear})`;
    ctx.beginPath();
    for (const i of falling) {
      const landed = buf.land[i] ?? 0;
      const grow = clamp01(landed * FALL_GROW);
      const sz = size * (FALL_SIZE_BASE + FALL_SIZE_BOOST * (1 - landed)) * grow;
      ctx.rect((buf.sx[i] ?? 0) - sz / 2, (buf.sy[i] ?? 0) - sz / 2, sz, sz);
    }
    ctx.fill();
  }
}

export function drawMesh(rc: RenderContext): void {
  const { rows, cols } = rc.scene.grid;
  const lastR = rows - 1;
  const byRows = Math.abs(Math.cos(rc.state.yaw)) >= Math.abs(Math.sin(rc.state.yaw));
  const colStride = isCompact(rc.viewport) ? 2 : 1;
  const lines = collectLines(rc, byRows, colStride);

  drawGroundShadow(rc);

  for (const line of lines) {
    const pts = linePoints(rows, cols, line.k, byRows, colStride);
    if (pts.length < 2) continue;
    const rowT = byRows ? (lastR === 0 ? 1 : line.k / lastR) : 0.5;
    const appear = byRows ? clamp01((1 - rowT) * LAST_ROW_FADE) : 1;
    if (rc.state.fillAlpha > MIN_FILL_ALPHA) drawSkirt(rc, pts, line.depth, appear);
    drawDots(rc, line, pts, rowT, appear);
  }
}
