import { easeInOutCubic, easeOutCubic, easeOutExpo, clamp01, phase } from './math';
import type { Buffers, Range, ViewState } from './types';

export const INTRO = {
  orbit: [0.6, 3.4] satisfies Range,
  done: 4.3,
  fall: { start: 0, spread: 1.2, jitter: 0.4, duration: 1.0, height: 0.9 },
  fill: [1.9, 3.4] satisfies Range,
  scan: [2.7, 4.2] satisfies Range,
  afterHud: 0.65,
  afterPins: 0.95,
  pinsDelay: 0.2,
  yawStart: -0.22,
};

export const FILL_ALPHA = 0.8;
const SCAN_SPAN = 1.2;
const SCAN_LEAD = 0.1;
const SWAY_WINDOW_MS = 7000;

export function stepIntro(state: ViewState, t: number): void {
  state.dirty = true;
  state.fallClock = t;
  state.fillAlpha = easeInOutCubic(phase(t, INTRO.fill)) * FILL_ALPHA;
  const scanT = phase(t, INTRO.scan);
  state.scanPos = scanT > 0 && scanT < 1 ? scanT * SCAN_SPAN - SCAN_LEAD : -1;
  state.hudAlpha = 0;
  state.pinReveal = 0;
  const orbitT = easeInOutCubic(phase(t, INTRO.orbit));
  if (!state.dragging) state.yaw = INTRO.yawStart * (1 - orbitT);
}

export function completeIntro(state: ViewState, buf: Buffers, now: number): void {
  state.introDone = true;
  state.introFinishedAt = now;
  state.swayUntil = now + SWAY_WINDOW_MS;
  state.fillAlpha = FILL_ALPHA;
  state.scanPos = -1;
  buf.land.fill(1);
  state.hudAlpha = 0;
  state.pinReveal = 0;
  state.yaw = 0;
  state.yawVel = 0;
}

export function stepReveal(state: ViewState, now: number): void {
  const after = (now - state.introFinishedAt) / 1000;
  state.hudAlpha = easeOutExpo(clamp01(after / INTRO.afterHud));
  state.pinReveal = easeOutCubic(clamp01((after - INTRO.pinsDelay) / INTRO.afterPins));
  if (state.pinReveal < 1 || state.hudAlpha < 1) state.dirty = true;
}

export function fallProgress(fallClock: number, delay: number): number {
  return easeOutCubic(clamp01((fallClock - delay) / INTRO.fall.duration));
}
