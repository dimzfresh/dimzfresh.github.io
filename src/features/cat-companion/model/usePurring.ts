import { useEffect, useEffectEvent } from 'react';
import type { Point } from '../lib/geometry';
import { startPurr } from '../lib/purr';
import { HEART_STREAM_MS } from './timings';

export function usePurring(holdPoint: Point | null, onHeart: (at: Point) => void) {
  const emitHeart = useEffectEvent(onHeart);
  useEffect(() => {
    if (!holdPoint) return;
    const stopPurr = startPurr();
    emitHeart(holdPoint);
    const timerId = window.setInterval(() => emitHeart(holdPoint), HEART_STREAM_MS);
    return () => {
      window.clearInterval(timerId);
      stopPurr();
    };
  }, [holdPoint]);
}
