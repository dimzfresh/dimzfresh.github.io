import { useEffect, useEffectEvent, useState, type MouseEvent, type PointerEvent, type RefObject } from 'react';
import { catAnchor, pointInStage, type Point } from '../lib/geometry';
import { HOLD_MS } from './timings';

type Press =
  | { phase: 'idle' }
  | { phase: 'pressed'; at: number; point: Point; canHold: boolean }
  | { phase: 'holding'; point: Point };

type Options = {
  stageRef: RefObject<HTMLElement | null>;
  catRef: RefObject<HTMLElement | null>;
  onTap: (at: Point) => void;
  onHoldStart: () => void;
  onHoldEnd: () => void;
};

export type PettingHandlers = {
  onPointerDown: (e: PointerEvent) => void;
  onPointerUp: () => void;
  onPointerLeave: () => void;
  onClick: (e: MouseEvent) => void;
  onContextMenu: (e: MouseEvent) => void;
};

const IDLE: Press = { phase: 'idle' };
const KEYBOARD_TAP_HEIGHT = 0.4;

export function useCatPetting({ stageRef, catRef, onTap, onHoldStart, onHoldEnd }: Options) {
  const [press, setPress] = useState<Press>(IDLE);
  const startHold = useEffectEvent(onHoldStart);

  useEffect(() => {
    if (press.phase !== 'pressed' || !press.canHold) return;
    const { point } = press;
    const timerId = window.setTimeout(() => {
      setPress({ phase: 'holding', point });
      startHold();
    }, HOLD_MS);
    return () => window.clearTimeout(timerId);
  }, [press]);

  const release = () => {
    if (press.phase === 'holding') {
      setPress(IDLE);
      onHoldEnd();
    } else if (press.phase === 'pressed') {
      setPress(IDLE);
      if (Date.now() - press.at <= HOLD_MS) onTap(press.point);
    }
  };

  const handlers: PettingHandlers = {
    onPointerDown: (e) => {
      const point = pointInStage(stageRef, e.clientX, e.clientY);
      if (point) setPress({ phase: 'pressed', at: Date.now(), point, canHold: true });
    },
    onPointerUp: release,
    onPointerLeave: () => {
      if (press.phase === 'holding') release();
      else if (press.phase === 'pressed') setPress({ ...press, canHold: false });
    },
    onClick: (e) => {
      // detail 0 — нажатие с клавиатуры (Enter/Пробел)
      if (e.detail !== 0) return;
      const point = catAnchor(catRef, stageRef, KEYBOARD_TAP_HEIGHT);
      if (point) onTap(point);
    },
    onContextMenu: (e) => e.preventDefault(),
  };

  return {
    holdPoint: press.phase === 'holding' ? press.point : null,
    handlers,
  };
}
