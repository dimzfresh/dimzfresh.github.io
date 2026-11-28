import { useCallback, useEffect, useMemo, useRef } from 'react';

export function useTimeout() {
  const timerId = useRef<number | undefined>(undefined);
  const clear = useCallback(() => window.clearTimeout(timerId.current), []);
  const set = useCallback((callback: () => void, ms: number) => {
    window.clearTimeout(timerId.current);
    timerId.current = window.setTimeout(callback, ms);
  }, []);
  useEffect(() => clear, [clear]);
  return useMemo(() => ({ set, clear }), [set, clear]);
}
