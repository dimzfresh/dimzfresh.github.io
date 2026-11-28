import { PITCH_REST } from './camera';
import { INTRO, fallProgress } from './intro';
import { clamp01 } from './math';
import { SCALE_W, isCompact } from './layout';
import type { Buffers, Scene, ViewState, Viewport } from './types';

const PLOT_GAP = 6;
const PLOT_MIN_W = 200;
const PLOT_CENTER_X = 0.46;
const HORIZON = 0.34;
const NEAR = 0.99;
const RELIEF = 0.58;
const FAR_SPREAD = 0.74;
const NEAR_SPREAD = 1.14;
const PITCH_DEPTH_TILT = 0.2;
const LIFT_BASE = 0.68;
const LIFT_DEPTH = 0.42;
const DROP_COMPACT = 0.1;
const DROP_WIDE = 0.04;
const COS_PITCH = Math.cos(PITCH_REST);
const SIN_PITCH = Math.sin(PITCH_REST);

const PROBE_RADIUS = 36;
const PROBE_STRIDE = 2;
const PROBE_FAR_PENALTY = 300;

export function createBuffers(size: number): Buffers {
  return {
    sx: new Float32Array(size),
    sy: new Float32Array(size),
    depth: new Float32Array(size),
    land: new Float32Array(size).fill(1),
  };
}

export function project(scene: Scene, buf: Buffers, viewport: Viewport, state: ViewState): void {
  const { cssW, cssH } = viewport;
  const { nx, nz, ngam, fallDelay } = scene;
  const { sx, sy, depth, land } = buf;
  const cosYaw = Math.cos(state.yaw);
  const sinYaw = Math.sin(state.yaw);
  const compact = isCompact(viewport);
  const padR = compact ? PLOT_GAP : SCALE_W + PLOT_GAP;
  const plotW = Math.max(PLOT_MIN_W, cssW - padR);
  const midX = plotW * PLOT_CENTER_X;
  const drop = cssH * (compact ? DROP_COMPACT : DROP_WIDE);
  // квадрат на диагоналях шире кадра: сжимаем след, чтобы он помещался всегда (при yaw = 0 k = 1)
  const fit = 1 / (Math.abs(cosYaw) + Math.abs(sinYaw));
  const n = scene.grid.rows * scene.grid.cols;

  for (let i = 0; i < n; i++) {
    const x = nx[i] ?? 0;
    let y = ngam[i] ?? 0;
    if (!state.introDone) {
      const landed = fallProgress(state.fallClock, fallDelay[i] ?? 0);
      land[i] = landed;
      y += (1 - landed) * INTRO.fall.height;
    }
    const z = nz[i] ?? 0;
    const x1 = (x * cosYaw - z * sinYaw) * fit;
    const z1 = (x * sinYaw + z * cosYaw) * fit;
    const y2 = y * COS_PITCH - z1 * SIN_PITCH * PITCH_DEPTH_TILT;
    const d = clamp01(z1 + 0.5);
    const spread = FAR_SPREAD + (NEAR_SPREAD - FAR_SPREAD) * d;
    sx[i] = midX + x1 * plotW * spread;
    const lift = y2 * cssH * RELIEF * (LIFT_BASE + LIFT_DEPTH * d);
    sy[i] = cssH * (HORIZON + (NEAR - HORIZON) * d) - lift + drop;
    depth[i] = d;
  }
}

export function nearestIndex(scene: Scene, buf: Buffers, x: number, y: number): number {
  const { rows, cols } = scene.grid;
  let best = -1;
  let bestD = PROBE_RADIUS * PROBE_RADIUS;
  for (let r = 0; r < rows; r += PROBE_STRIDE) {
    for (let c = 0; c < cols; c += PROBE_STRIDE) {
      const i = r * cols + c;
      const dx = (buf.sx[i] ?? 0) - x;
      const dy = (buf.sy[i] ?? 0) - y;
      // ближние к зрителю точки предпочтительнее — зонд не прилипает к обратному склону
      const d = dx * dx + dy * dy + (1 - (buf.depth[i] ?? 0)) * PROBE_FAR_PENALTY;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
  }
  return best;
}
