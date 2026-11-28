import type { Viewport } from './types';

const MIN_W = 320;
const MIN_H = 280;
// на телефоне панель браузера дёргает высоту — мелкие скачки игнорируем
const COARSE_HEIGHT_SLACK = 160;
// на тонких точках 1,75 неотличимо от 2, а пикселей в 1,5 раза меньше
const DPR_CAP_COARSE = 1.75;
const DPR_CAP = 2;

export function fitCanvas(
  root: HTMLElement,
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  viewport: Viewport,
  coarse: boolean,
): boolean {
  // Размер раскладки, а не getBoundingClientRect: лист на телефоне открывается с transform: scale.
  const w = Math.max(MIN_W, root.clientWidth);
  const h = Math.max(MIN_H, root.clientHeight);
  const sameHeight = coarse ? Math.abs(h - viewport.cssH) < COARSE_HEIGHT_SLACK : h === viewport.cssH;
  if (viewport.cssW && w === viewport.cssW && sameHeight) return false;
  viewport.cssW = w;
  viewport.cssH = h;
  viewport.dpr = Math.min(window.devicePixelRatio || 1, coarse ? DPR_CAP_COARSE : DPR_CAP);
  canvas.width = Math.round(w * viewport.dpr);
  canvas.height = Math.round(h * viewport.dpr);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  ctx.setTransform(viewport.dpr, 0, 0, viewport.dpr, 0, 0);
  return true;
}
