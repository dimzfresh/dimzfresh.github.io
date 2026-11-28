import { TAU } from './math';
import type { ViewState } from './types';

export const PITCH_REST = 0.08;
export const YAW_DRAG = 0.016;
export const YAW_FLING = 0.00135;

const MIN_YAW_VEL = 0.00008;
const YAW_DAMPING = 0.94;
const SWAY_ZONE = 0.12;
const SWAY_FREQ = 0.00028;
const SWAY_AMP = 0.035;
const SWAY_EASE = 0.03;

export function wrapYaw(a: number): number {
  a %= TAU;
  if (a > Math.PI) a -= TAU;
  else if (a < -Math.PI) a += TAU;
  return a;
}

function isSwaying(state: ViewState, now: number): boolean {
  return Math.abs(state.yaw) < SWAY_ZONE && now < state.swayUntil;
}

export function coast(state: ViewState, now: number): boolean {
  if (Math.abs(state.yawVel) > MIN_YAW_VEL) {
    state.yaw = wrapYaw(state.yaw + state.yawVel);
    state.yawVel *= YAW_DAMPING;
    return true;
  }
  state.yawVel = 0;
  if (!isSwaying(state, now)) return false;
  const sway = Math.sin(now * SWAY_FREQ) * SWAY_AMP;
  state.yaw += (sway - state.yaw) * SWAY_EASE;
  return true;
}

export function isCameraMoving(state: ViewState, now: number): boolean {
  return state.dragging || Math.abs(state.yawVel) > MIN_YAW_VEL || (state.introDone && isSwaying(state, now));
}
