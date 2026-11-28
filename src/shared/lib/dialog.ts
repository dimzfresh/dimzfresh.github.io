import { useEffect, useEffectEvent, useRef, type RefObject } from 'react';

export function useEscape(onClose: () => void, isActive: boolean) {
  const close = useEffectEvent(onClose);
  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    addEventListener('keydown', onKeyDown);
    return () => removeEventListener('keydown', onKeyDown);
  }, [isActive]);
}

export function useDialogFocus(isActive: boolean, target: RefObject<HTMLElement | null>) {
  const opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!isActive) return;
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    target.current?.focus();
    return () => {
      const previous = opener.current;
      opener.current = null;
      if (previous?.isConnected) previous.focus();
    };
  }, [isActive, target]);
}
