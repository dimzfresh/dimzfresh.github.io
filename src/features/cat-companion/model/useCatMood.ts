import { useCallback, useEffect, useState } from 'react';
import type { Text } from '@/shared/i18n';
import { lines, type Mood } from './content';
import { BLINK_EVERY_MS, BLINK_MS, MOOD_SETTLE_MS, SLEEP_MS } from './timings';
import { useTimeout } from './useTimeout';

const isFleeting = (mood: Mood) => mood === 'happy' || mood === 'wink';

export function useCatMood(prefersReducedMotion: boolean) {
  const [mood, setMood] = useState<Mood>('base');
  const [line, setLine] = useState<Text>(lines.greeting);
  const [lineKey, setLineKey] = useState(0);
  const sleepTimer = useTimeout();
  const settleTimer = useTimeout();

  const say = useCallback((text: Text) => {
    setLine(text);
    setLineKey((n) => n + 1);
  }, []);

  const keepAwake = useCallback(() => {
    sleepTimer.set(() => {
      setMood('sleep');
      say(lines.asleep);
    }, SLEEP_MS);
  }, [sleepTimer, say]);

  const settleLater = useCallback(() => {
    settleTimer.set(() => setMood((m) => (isFleeting(m) ? 'base' : m)), MOOD_SETTLE_MS);
  }, [settleTimer]);

  useEffect(() => keepAwake(), [keepAwake]);

  useEffect(() => {
    if (mood === 'blink') {
      const timerId = window.setTimeout(() => setMood('base'), BLINK_MS);
      return () => window.clearTimeout(timerId);
    }
    if (mood !== 'base' || prefersReducedMotion) return;
    const timerId = window.setTimeout(() => setMood('blink'), BLINK_EVERY_MS);
    return () => window.clearTimeout(timerId);
  }, [mood, prefersReducedMotion]);

  return { mood, setMood, line, lineKey, say, keepAwake, settleLater };
}
