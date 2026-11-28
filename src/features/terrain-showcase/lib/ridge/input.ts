import { withSignal } from './events';
import { YAW_DRAG, YAW_FLING, wrapYaw } from './camera';
import type { ViewState } from './types';

const TAP_MAX_MS = 350;
const TAP_MAX_MOVE = 10;
const INTENT_THRESHOLD = 8;

export type PointerHandlers = {
  readonly state: ViewState;
  finishIntro(): void;
  markDirty(): void;
  probeAt(x: number, y: number): void;
};

type Point = { readonly x: number; readonly y: number };

// колесо не перехватываем: оно должно листать страницу
export function attachPointerInput(canvas: HTMLCanvasElement, h: PointerHandlers, signal?: AbortSignal): void {
  const { state } = h;
  let activeId: number | null = null;
  let pending = false;
  let moved = false;
  let lastX = 0;
  let downX = 0;
  let downY = 0;
  let downT = 0;

  const pointerPos = (e: PointerEvent): Point => {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const endGesture = () => {
    pending = false;
    activeId = null;
    state.dragging = false;
  };

  const startDrag = (e: PointerEvent, p: Point) => {
    pending = false;
    state.dragging = true;
    // без рывка: поворот начинается с точки, где жест распознан
    lastX = p.x;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // указатель уже отпущен — захватывать нечего
    }
    h.markDirty();
  };

  const onDown = (e: PointerEvent) => {
    // второй палец (щипок) отменяет жест, зонд не ставится
    if (activeId !== null && e.pointerId !== activeId) {
      endGesture();
      return;
    }
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (!state.introDone) h.finishIntro();
    // захват откладываем: вертикальный жест должен прокручивать страницу
    activeId = e.pointerId;
    pending = true;
    state.dragging = false;
    moved = false;
    state.yawVel = 0;
    const p = pointerPos(e);
    lastX = p.x;
    downX = p.x;
    downY = p.y;
    downT = performance.now();
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerId !== activeId) return;
    const p = pointerPos(e);
    const dx = p.x - lastX;
    const tx = p.x - downX;
    const ty = p.y - downY;
    if (Math.abs(tx) > TAP_MAX_MOVE || Math.abs(ty) > TAP_MAX_MOVE) moved = true;
    if (pending && !state.dragging) {
      if (Math.abs(ty) > INTENT_THRESHOLD && Math.abs(ty) >= Math.abs(tx)) {
        pending = false;
        moved = true;
      } else if (Math.abs(tx) > INTENT_THRESHOLD) {
        startDrag(e, p);
      }
      return;
    }
    if (!state.dragging) return;
    state.yaw = wrapYaw(state.yaw + dx * YAW_DRAG);
    state.yawVel = dx * YAW_FLING;
    lastX = p.x;
    h.markDirty();
  };

  const onUp = (e: PointerEvent) => {
    if (e.pointerId !== activeId) return;
    const isTap = pending && performance.now() - downT <= TAP_MAX_MS && !moved;
    endGesture();
    if (isTap) {
      const { x, y } = pointerPos(e);
      h.probeAt(x, y);
    }
    h.markDirty();
  };

  const onCancel = (e: PointerEvent) => {
    if (activeId !== null && e.pointerId !== activeId) return;
    endGesture();
    h.markDirty();
  };

  canvas.addEventListener('pointerdown', onDown, withSignal(signal));
  canvas.addEventListener('pointermove', onMove, withSignal(signal));
  canvas.addEventListener('pointerup', onUp, withSignal(signal));
  canvas.addEventListener('pointercancel', onCancel, withSignal(signal));
}
