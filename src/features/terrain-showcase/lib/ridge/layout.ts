import type { Viewport } from './types';

export const COMPACT_WIDTH = 700;
export const SCALE_W = 58;

export function isCompact({ cssW }: Viewport): boolean {
  return cssW < COMPACT_WIDTH;
}
