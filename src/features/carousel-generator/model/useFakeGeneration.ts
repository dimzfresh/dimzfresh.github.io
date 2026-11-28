import { useCallback, useEffect, useRef, useState } from 'react';
import type { Lang } from '@/shared/i18n';
import { generateCarousel, type Slide } from './generate';

export function useFakeGeneration(delayMs: number) {
  const [slides, setSlides] = useState<Slide[] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const timerId = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerId.current), []);

  const generate = useCallback(
    (topic: string, lang: Lang) => {
      setIsGenerating(true);
      setSlides(null);
      window.clearTimeout(timerId.current);
      timerId.current = window.setTimeout(() => {
        setSlides(generateCarousel(topic, lang));
        setIsGenerating(false);
      }, delayMs);
    },
    [delayMs],
  );

  return { slides, isGenerating, generate };
}
