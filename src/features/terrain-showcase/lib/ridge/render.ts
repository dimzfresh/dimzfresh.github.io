import { formatElev, formatTemp } from './i18n';
import { drawFeature, drawPin } from './labels';
import { SCALE_W, isCompact } from './layout';
import { clamp01 } from './math';
import { drawMesh } from './mesh';
import { BG, HAZARD, INK, MAJOR, PANEL, PEAK, SCALE_LOW, SCALE_OUTLINE, SCALE_TICK, font, roundRect } from './theme';
import type { Rect, RenderContext } from './types';

const MIN_HUD_ALPHA = 0.02;
const SCALE_INSET = 6;
const SCALE_TOP = 0.16;
const SCALE_BOTTOM = 0.72;
const SCALE_BAR_X = 8;
const SCALE_BAR_W = 5;
const SCALE_PANEL_RADIUS = 8;
const SCALE_PANEL_PAD_X = 6;
const SCALE_PANEL_PAD_TOP = 22;
const SCALE_PANEL_EXTRA_W = 14;
const SCALE_PANEL_EXTRA_H = 48;
const SCALE_TICK_FROM = 13;
const SCALE_TICK_TO = 22;
const SCALE_LABEL_GAP = 4;
const AXIS_LABEL_DX = -2;
const AXIS_LABEL_DY = -12;
// сдвиг на полпикселя — однопиксельная обводка без размытия
const CRISP = 0.5;
const SCALE_STEPS = [
  { above: 2000, step: 500 },
  { above: 1200, step: 250 },
];
const SCALE_STEP_DEFAULT = 200;

const COMPASS_RIGHT = 28;
const COMPASS_Y = 36;
const COMPASS_LABEL_GAP = 14;
const COMPASS_ARROW: readonly (readonly [number, number])[] = [
  [0, -11],
  [5, 8],
  [0, 4],
  [-5, 8],
];

const MIN_PIN_REVEAL = 0.05;
const COMPACT_LANDFORMS = 3;
const LANDFORM_FADE = 2.5;
const PINS_FROM = 0.4;
const PINS_FADE = 0.45;

function scaleStep(span: number): number {
  return SCALE_STEPS.find((s) => span > s.above)?.step ?? SCALE_STEP_DEFAULT;
}

function drawScale({ ctx, scene, viewport, state }: RenderContext): void {
  if (state.hudAlpha < MIN_HUD_ALPHA || isCompact(viewport)) return;
  const { cssW, cssH } = viewport;
  const { low, high } = scene.grid;
  const x = cssW - SCALE_W - SCALE_INSET;
  const top = cssH * SCALE_TOP;
  const bot = cssH * SCALE_BOTTOM;
  const h = bot - top;
  const shown = clamp01(state.hudAlpha);
  const fillH = h * shown;

  ctx.globalAlpha = state.hudAlpha;
  ctx.fillStyle = PANEL;
  roundRect(
    ctx,
    x - SCALE_PANEL_PAD_X,
    top - SCALE_PANEL_PAD_TOP,
    SCALE_W + SCALE_PANEL_EXTRA_W,
    h + SCALE_PANEL_EXTRA_H,
    SCALE_PANEL_RADIUS,
  );
  ctx.fill();

  const grad = ctx.createLinearGradient(0, bot, 0, top);
  grad.addColorStop(0, SCALE_LOW);
  grad.addColorStop(0.45, MAJOR);
  grad.addColorStop(1, PEAK);
  ctx.fillStyle = grad;
  ctx.fillRect(x + SCALE_BAR_X, bot - fillH, SCALE_BAR_W, fillH);

  ctx.strokeStyle = SCALE_OUTLINE;
  ctx.lineWidth = 1;
  ctx.strokeRect(x + (SCALE_BAR_X + CRISP), top + CRISP, SCALE_BAR_W - 1, h - 1);

  ctx.font = font(500, 11);
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  const span = high - low;
  const stepM = scaleStep(span);
  const shownHigh = low + span * shown;
  for (let m = Math.ceil(low / stepM) * stepM; m <= shownHigh + 0.1; m += stepM) {
    const y = bot - ((m - low) / span) * h;
    ctx.beginPath();
    ctx.moveTo(x + SCALE_TICK_FROM, y);
    ctx.lineTo(x + SCALE_TICK_TO, y);
    ctx.strokeStyle = SCALE_TICK;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.fillText(String(Math.round(m)), x + SCALE_W + SCALE_LABEL_GAP, y);
  }

  ctx.fillStyle = PEAK;
  ctx.textAlign = 'left';
  ctx.font = font(600, 10);
  ctx.fillText(scene.labels.axis, x + AXIS_LABEL_DX, top + AXIS_LABEL_DY);
  ctx.globalAlpha = 1;
}

function drawCompass({ ctx, viewport, state }: RenderContext): void {
  if (isCompact(viewport) || state.hudAlpha < MIN_HUD_ALPHA) return;
  const cx = viewport.cssW - SCALE_W - COMPASS_RIGHT;
  const cy = COMPASS_Y;
  ctx.globalAlpha = state.hudAlpha;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-state.yaw);
  ctx.beginPath();
  for (const [px, py] of COMPASS_ARROW) ctx.lineTo(px, py);
  ctx.closePath();
  ctx.fillStyle = HAZARD;
  ctx.fill();
  ctx.restore();
  ctx.font = font(600, 11);
  ctx.fillStyle = PEAK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('N', cx, cy + COMPASS_LABEL_GAP);
  ctx.globalAlpha = 1;
}

function drawProbe({ ctx, scene, buf, viewport, state }: RenderContext, occupied: Rect[]): void {
  const probe = state.probe;
  if (probe === null) return;
  const text = formatElev(scene.grid.elev[probe] ?? 0, scene.lang);
  drawPin(ctx, viewport, buf.sx[probe] ?? 0, buf.sy[probe] ?? 0, text, true, occupied);
}

function drawLabels(rc: RenderContext): void {
  const { ctx, scene, buf, viewport, state } = rc;
  const { landforms, pins, lang } = scene;
  const occupied: Rect[] = [];
  const cap = isCompact(viewport) ? COMPACT_LANDFORMS : landforms.length;
  const shownCount = Math.ceil(cap * state.pinReveal);
  landforms.slice(0, shownCount).forEach((f, i) => {
    ctx.globalAlpha = clamp01((state.pinReveal - i / landforms.length) * LANDFORM_FADE);
    drawFeature(ctx, viewport, buf.sx[f.i] ?? 0, buf.sy[f.i] ?? 0, f.label, formatElev(f.elev, lang), f.kind, occupied);
    ctx.globalAlpha = 1;
  });
  if (state.pinReveal > PINS_FROM) {
    for (const pin of pins) {
      ctx.globalAlpha = clamp01((state.pinReveal - PINS_FROM) / PINS_FADE);
      const text = `${formatTemp(pin.temp)} · ${formatElev(pin.elev, lang)}`;
      drawPin(ctx, viewport, buf.sx[pin.i] ?? 0, buf.sy[pin.i] ?? 0, text, false, occupied);
      ctx.globalAlpha = 1;
    }
  }
  drawProbe(rc, occupied);
}

export function drawFrame(rc: RenderContext): void {
  const { ctx, viewport, state } = rc;
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, viewport.cssW, viewport.cssH);
  drawMesh(rc);
  drawScale(rc);
  drawCompass(rc);
  if (!state.introDone) return;
  if (state.pinReveal > MIN_PIN_REVEAL) drawLabels(rc);
  else drawProbe(rc, []);
}
