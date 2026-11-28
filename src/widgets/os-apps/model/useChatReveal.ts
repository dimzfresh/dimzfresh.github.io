import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/shared/lib/hooks';

const FIRST_MESSAGE_DELAY_MS = 600;
const NEXT_MESSAGE_DELAY_MS = 1100;

/** Сообщения приходят по одному, перед каждым — «печатает…». При reduced motion всё видно сразу. */
export function useChatReveal(total: number) {
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(0);
  const visible = prefersReducedMotion ? total : revealed;

  useEffect(() => {
    if (prefersReducedMotion || revealed >= total) return;
    const delay = revealed === 0 ? FIRST_MESSAGE_DELAY_MS : NEXT_MESSAGE_DELAY_MS;
    const id = setTimeout(() => setRevealed((n) => n + 1), delay);
    return () => clearTimeout(id);
  }, [prefersReducedMotion, revealed, total]);

  return { visible, isTyping: visible < total, isComplete: visible >= total };
}
