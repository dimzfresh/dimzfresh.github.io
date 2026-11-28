import { SCALE_W, isCompact } from './layout';
import { BADGE, BG, HAZARD, INK, MUTED, PEAK, font, roundRect } from './theme';
import type { LandmarkKind, Rect, Viewport } from './types';

const BADGE_GAP = 12;
const EDGE = 6;
const RIGHT_EDGE = 10;
// подписи не заезжают под шапку и подсказку: вид «сзади» поднимает пики к верхнему краю
const COMPACT_TOP = 104;
const SLOT_OFFSETS_Y = [-26, 12, -48, 34, -70, 56, -92, 78];
const STACK_START_Y = 14;
const STACK_GAP = 8;
const STACK_TRIES = 12;
const OVERLAP_PAD = 6;

const MARK_ARM = 5;
const MARK_DOT = 2.2;
const MARK_ACTIVE_R = 5;
const MARK_LINE_W = 1.25;
const MARK_ACTIVE_RING = 2;

const PIN_PAD_X = 6;
const PIN_H = 16;
const FEATURE_PAD_X = 7;
const FEATURE_H = 28;
const FEATURE_TITLE_Y = 9;
const FEATURE_ELEV_Y = 20;
const BADGE_RADIUS = 6;

function rectsOverlap(a: Rect, b: Rect, pad = OVERLAP_PAD): boolean {
  return !(a.x + a.w + pad < b.x || b.x + b.w + pad < a.x || a.y + a.h + pad < b.y || b.y + b.h + pad < a.y);
}

function isFree(slot: Rect, occupied: readonly Rect[]): boolean {
  return !occupied.some((o) => rectsOverlap(o, slot));
}

function placeBadge(viewport: Viewport, anchorX: number, anchorY: number, w: number, h: number, occupied: Rect[]) {
  const { cssW, cssH } = viewport;
  const compact = isCompact(viewport);
  const maxX = cssW - (compact ? 0 : SCALE_W) - RIGHT_EDGE;
  const minY = compact ? COMPACT_TOP : EDGE;
  const maxY = cssH - h - EDGE;
  const slots: Rect[] = [];
  for (const side of [1, -1]) {
    for (const dy of SLOT_OFFSETS_Y) {
      const bx = side > 0 ? anchorX + BADGE_GAP : anchorX - w - BADGE_GAP;
      const x = Math.max(EDGE, Math.min(bx, maxX - w));
      const y = Math.max(minY, Math.min(anchorY + dy, maxY));
      slots.push({ x, y, w, h });
    }
  }
  const free = slots.find((slot) => isFree(slot, occupied));
  if (free) {
    occupied.push(free);
    return free;
  }
  let y = Math.min(anchorY + STACK_START_Y, maxY);
  const x = Math.max(EDGE, Math.min(anchorX + BADGE_GAP, maxX - w));
  for (let k = 0; k < STACK_TRIES; k++) {
    const slot = { x, y, w, h };
    if (isFree(slot, occupied)) {
      occupied.push(slot);
      return slot;
    }
    y = Math.min(y + h + STACK_GAP, maxY);
  }
  const fallback = slots[0] ?? { x, y, w, h };
  occupied.push(fallback);
  return fallback;
}

function drawMark(ctx: CanvasRenderingContext2D, x: number, y: number, accent: string, active: boolean): void {
  if (active) {
    ctx.beginPath();
    ctx.arc(x, y, MARK_ACTIVE_R, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.strokeStyle = BG;
    ctx.lineWidth = MARK_ACTIVE_RING;
    ctx.stroke();
    return;
  }
  ctx.strokeStyle = accent;
  ctx.lineWidth = MARK_LINE_W;
  ctx.beginPath();
  ctx.moveTo(x - MARK_ARM, y);
  ctx.lineTo(x + MARK_ARM, y);
  ctx.moveTo(x, y - MARK_ARM);
  ctx.lineTo(x, y + MARK_ARM);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, MARK_DOT, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();
}

export function drawPin(
  ctx: CanvasRenderingContext2D,
  viewport: Viewport,
  x: number,
  y: number,
  text: string,
  active: boolean,
  occupied: Rect[],
): void {
  drawMark(ctx, x, y, active ? HAZARD : PEAK, active);
  ctx.font = font(500, 11);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const boxW = ctx.measureText(text).width + PIN_PAD_X * 2;
  const slot = placeBadge(viewport, x, y, boxW, PIN_H, occupied);
  ctx.fillStyle = BADGE;
  roundRect(ctx, slot.x, slot.y, boxW, PIN_H, BADGE_RADIUS);
  ctx.fill();
  ctx.fillStyle = active ? HAZARD : INK;
  ctx.fillText(text, slot.x + PIN_PAD_X, slot.y + PIN_H / 2);
}

function featureAccent(kind: LandmarkKind): string {
  return kind === 'peak' ? HAZARD : kind === 'valley' ? MUTED : PEAK;
}

export function drawFeature(
  ctx: CanvasRenderingContext2D,
  viewport: Viewport,
  x: number,
  y: number,
  title: string,
  elevText: string,
  kind: LandmarkKind,
  occupied: Rect[],
): void {
  const accent = featureAccent(kind);
  drawMark(ctx, x, y, accent, false);

  const heading = title.toUpperCase();
  const titleFont = font(600, 10);
  const elevFont = font(500, 10);
  ctx.font = titleFont;
  const w1 = ctx.measureText(heading).width;
  ctx.font = elevFont;
  const w2 = ctx.measureText(elevText).width;
  const boxW = Math.max(w1, w2) + FEATURE_PAD_X * 2;
  const slot = placeBadge(viewport, x, y, boxW, FEATURE_H, occupied);

  ctx.fillStyle = BADGE;
  roundRect(ctx, slot.x, slot.y, boxW, FEATURE_H, BADGE_RADIUS);
  ctx.fill();
  ctx.font = titleFont;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = accent;
  ctx.fillText(heading, slot.x + FEATURE_PAD_X, slot.y + FEATURE_TITLE_Y);
  ctx.font = elevFont;
  ctx.fillStyle = MUTED;
  ctx.fillText(elevText, slot.x + FEATURE_PAD_X, slot.y + FEATURE_ELEV_Y);
}
