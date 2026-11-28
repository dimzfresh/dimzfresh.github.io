import type { ReactNode } from 'react';
import { useCountdownToMidnight } from '@/shared/lib/hooks';

export function Countdown({ children }: { children: (h: string, m: string, s: string) => ReactNode }) {
  const [h, m, s] = useCountdownToMidnight();
  return <>{children(h, m, s)}</>;
}
