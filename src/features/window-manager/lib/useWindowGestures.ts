import { useRef, type PointerEvent, type RefObject } from 'react';
import { MENU_BAR_HEIGHT } from '@/shared/config';
import type { WinRect } from '../model/windows';

const MIN_WIDTH = 380;
const MIN_HEIGHT = 280;
const KEEP_VISIBLE_X = 120;
const KEEP_VISIBLE_Y = 80;
const SCREEN_MARGIN = 8;

type Point = { x: number; y: number };

/** Во время жеста меняется только style рамки; итог уходит в менеджер окон один раз, на отпускании. */
export function useWindowGestures(
  frameRef: RefObject<HTMLElement | null>,
  rect: WinRect,
  onMove: (x: number, y: number) => void,
  onResize: (w: number, h: number) => void,
) {
  const dragOffset = useRef<Point | null>(null);
  const resizeStart = useRef<(Point & { w: number; h: number }) | null>(null);
  const draft = useRef<WinRect | null>(null);

  const commitMove = () => {
    dragOffset.current = null;
    if (draft.current) onMove(draft.current.x, draft.current.y);
    draft.current = null;
  };
  const commitResize = () => {
    resizeStart.current = null;
    if (draft.current) onResize(draft.current.w, draft.current.h);
    draft.current = null;
  };

  const drag = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (e.target instanceof Element && e.target.closest('button')) return;
      dragOffset.current = { x: e.clientX - rect.x, y: e.clientY - rect.y };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const frame = frameRef.current,
        offset = dragOffset.current;
      if (!frame || !offset) return;
      const x = Math.min(innerWidth - KEEP_VISIBLE_X, Math.max(KEEP_VISIBLE_X - rect.w, e.clientX - offset.x));
      const y = Math.min(innerHeight - KEEP_VISIBLE_Y, Math.max(MENU_BAR_HEIGHT + 4, e.clientY - offset.y));
      frame.style.left = `${x}px`;
      frame.style.top = `${y}px`;
      draft.current = { ...rect, ...draft.current, x, y };
    },
    onPointerUp: commitMove,
    onPointerCancel: commitMove,
    onLostPointerCapture: commitMove,
  };

  const resize = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      e.stopPropagation();
      resizeStart.current = { x: e.clientX, y: e.clientY, w: rect.w, h: rect.h };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const frame = frameRef.current,
        start = resizeStart.current;
      if (!frame || !start) return;
      const w = Math.max(MIN_WIDTH, Math.min(innerWidth - rect.x - SCREEN_MARGIN, start.w + e.clientX - start.x));
      const h = Math.max(MIN_HEIGHT, Math.min(innerHeight - rect.y - SCREEN_MARGIN, start.h + e.clientY - start.y));
      frame.style.width = `${w}px`;
      frame.style.height = `${h}px`;
      draft.current = { ...rect, ...draft.current, w, h };
    },
    onPointerUp: commitResize,
    onPointerCancel: commitResize,
    onLostPointerCapture: commitResize,
  };

  return { drag, resize };
}
