import { useEffect, useRef } from 'react';
import { asset } from '@/shared/config';
import { useI18n } from '@/shared/i18n';
import { loadFonts } from '@/shared/lib/fonts';
import { mountRidge } from '../lib/ridge';
import './terrain.css';

// шрифт нужен подписям, которые рисуются в canvas
loadFonts('plex');

export function TerrainShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { lang, t } = useI18n();

  // подписи рисуются в canvas, поэтому при смене языка рельеф монтируется заново
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ac = new AbortController();
    el.replaceChildren();
    el.classList.remove('ridge-ready', 'ridge-booting', 'ridge-failed');
    void mountRidge(el, ac.signal);
    return () => {
      ac.abort();
      el.replaceChildren();
    };
  }, [lang]);

  return (
    <div className="showcase terrain-wrap">
      <div
        ref={ref}
        className="ridge"
        data-lang={lang}
        data-terrain={asset('terrain/rosa.json')}
        data-place={t('Роза Хутор · DEM', 'Rosa Khutor · DEM')}
        data-hint={t(
          'Потяните вбок — гора повернётся · нажмите на склон — прогноз в точке',
          'Drag sideways to rotate · tap a slope for a spot forecast',
        )}
      />
    </div>
  );
}
