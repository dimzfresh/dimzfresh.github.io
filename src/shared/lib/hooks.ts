import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type RefObject } from 'react';
import { mediaMatches, reducedMotionQuery, watchMedia } from './media';

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback((cb: () => void) => watchMedia(query, cb), [query]);
  return useSyncExternalStore(
    subscribe,
    () => mediaMatches(query),
    () => false,
  );
}

export const useReducedMotion = () => useMediaQuery(reducedMotionQuery);

export function useInView<T extends Element>(
  options: IntersectionObserverInit & { once?: boolean } = {},
): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const { once = false, root, rootMargin, threshold } = options;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) io.disconnect();
      },
      {
        root: root ?? null,
        ...(rootMargin !== undefined && { rootMargin }),
        ...(threshold !== undefined && { threshold }),
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, root, rootMargin, threshold]);
  return [ref, inView];
}

export function useClock(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let id = 0;
    const tick = () => {
      setNow(new Date());
      id = window.setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
    };
    id = window.setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
    return () => clearTimeout(id);
  }, []);
  return now;
}

export function useCountdownToMidnight(): [string, string, string] {
  const calc = (): [string, string, string] => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(24, 0, 0, 0);
    const s = Math.floor((end.getTime() - now.getTime()) / 1000);
    const pad = (v: number) => String(Math.floor(v)).padStart(2, '0');
    return [pad(s / 3600), pad((s / 60) % 60), pad(s % 60)];
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function useToast(ms = 1900) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = useCallback(
    (text: string) => {
      setMessage(text);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMessage(null), ms);
    },
    [ms],
  );
  useEffect(() => () => clearTimeout(timer.current), []);
  return useMemo(() => ({ message, show }), [message, show]);
}
