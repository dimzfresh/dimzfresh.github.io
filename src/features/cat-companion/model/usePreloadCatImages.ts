import { useEffect } from 'react';
import { catSrc } from '../lib/assets';
import { outfits, POSES } from './content';

const IMAGES = [...POSES, ...outfits.filter((o) => o.wear).map((o) => `wear-${o.wear}`)];

export function usePreloadCatImages(isEnabled: boolean) {
  useEffect(() => {
    if (!isEnabled) return;
    IMAGES.forEach((name) => {
      new Image().src = catSrc(name);
    });
  }, [isEnabled]);
}
