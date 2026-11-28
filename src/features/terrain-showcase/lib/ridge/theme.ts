export const BG = '#15171b';
export const INK = '#e9eeff';
export const PEAK = '#9db8ff';
export const MUTED = '#7d88a8';
export const HAZARD = '#ffb347';
export const MAJOR = '#5b8cff';
export const SCALE_LOW = '#3c4870';
export const PANEL = 'rgba(21,23,27,0.72)';
export const BADGE = 'rgba(21,23,27,0.78)';
export const SCALE_OUTLINE = 'rgba(233,238,255,0.28)';
export const SCALE_TICK = 'rgba(233,238,255,0.55)';

const FONT_FAMILY = '"IBM Plex Sans", system-ui, sans-serif';

export function font(weight: number, size: number): string {
  return `${weight} ${size}px ${FONT_FAMILY}`;
}

export function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
