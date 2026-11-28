import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { useReducedMotion } from '@/shared/lib/hooks';

const FLY_MS = 700;
const DOT_RADIUS = 20;
const LANDED_DOT_SIZE = 10;
const TARGET_INSET = 12;

type Point = { x: number; y: number };

export type FlyState =
  { phase: 'idle' } | { phase: 'start'; from: Point } | { phase: 'flying'; from: Point; to: Point };

const IDLE: FlyState = { phase: 'idle' };

export function flyDotStyle(fly: Exclude<FlyState, { phase: 'idle' }>): CSSProperties {
  if (fly.phase === 'flying') return { left: fly.to.x, top: fly.to.y, width: LANDED_DOT_SIZE, height: LANDED_DOT_SIZE };
  return { left: fly.from.x, top: fly.from.y };
}

export function useFlyToCart(containerRef: RefObject<HTMLElement | null>) {
  const [fly, setFly] = useState<FlyState>(IDLE);
  const isReducedMotion = useReducedMotion();
  const timers = useRef(new Set<number>());

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => clearTimeout(id));
  }, []);

  const flyToCart = useCallback(
    (source: Element, target: Element | null | undefined, onLand: () => void) => {
      const container = containerRef.current?.getBoundingClientRect();
      const targetRect = target?.getBoundingClientRect();
      const land = () => {
        setFly(IDLE);
        onLand();
      };
      if (!container || !targetRect || isReducedMotion) {
        land();
        return;
      }

      const sourceRect = source.getBoundingClientRect();
      const from = {
        x: sourceRect.left - container.left + sourceRect.width / 2 - DOT_RADIUS,
        y: sourceRect.top - container.top + sourceRect.height / 2 - DOT_RADIUS,
      };
      const to = { x: targetRect.right - container.left - TARGET_INSET, y: targetRect.top - container.top };
      setFly({ phase: 'start', from });
      // два кадра: точка должна отрисоваться в начале, иначе transition не сработает
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          setFly((current) => (current.phase === 'idle' ? current : { phase: 'flying', from: current.from, to })),
        ),
      );

      const timer = window.setTimeout(() => {
        timers.current.delete(timer);
        land();
      }, FLY_MS);
      timers.current.add(timer);
    },
    [containerRef, isReducedMotion],
  );

  return { fly, flyToCart };
}
