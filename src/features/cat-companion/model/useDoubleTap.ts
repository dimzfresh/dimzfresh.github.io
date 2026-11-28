import { useCallback, useRef } from 'react';
import { DOUBLE_TAP_MS } from './timings';

export function useDoubleTap(windowMs = DOUBLE_TAP_MS) {
  const lastTapAt = useRef(0);
  return useCallback(() => {
    const now = Date.now();
    const isDoubleTap = now - lastTapAt.current < windowMs;
    lastTapAt.current = now;
    return isDoubleTap;
  }, [windowMs]);
}
