import { useRef, type PointerEvent, type RefObject } from 'react';

const DISMISS_DISTANCE = 120;

export function useSheetDrag(sheetRef: RefObject<HTMLElement | null>, onDismiss: () => void) {
  const drag = useRef<{ startY: number; distance: number } | null>(null);

  const settle = (isRelease: boolean) => {
    const state = drag.current,
      sheet = sheetRef.current;
    if (!state || !sheet) return;
    drag.current = null;
    if (isRelease && state.distance > DISMISS_DISTANCE) {
      onDismiss();
      return;
    }
    sheet.style.transition = 'transform .3s var(--ease), border-radius .3s';
    sheet.style.transform = '';
    sheet.style.borderRadius = '';
    sheet.addEventListener(
      'transitionend',
      () => {
        sheet.style.transition = '';
      },
      { once: true },
    );
  };

  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if ((e.target as Element).closest('button')) return;
      drag.current = { startY: e.clientY, distance: 0 };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const state = drag.current,
        sheet = sheetRef.current;
      if (!state || !sheet) return;
      state.distance = Math.max(0, e.clientY - state.startY);
      sheet.style.transform = `translateY(${state.distance}px) scale(${1 - state.distance / 3000})`;
      sheet.style.borderRadius = `${Math.min(28, state.distance / 4)}px`;
    },
    onPointerUp: () => settle(true),
    onPointerCancel: () => settle(false),
    onLostPointerCapture: () => settle(false),
  };
}
