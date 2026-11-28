import type { Labels } from './types';

const EN: Labels = {
  hint: 'Drag sideways to rotate · tap a slope for a spot forecast',
  aria: 'Interactive mountain relief',
  axis: 'elev m',
  probe: 'Probe',
};

const LABELS: Readonly<Record<string, Labels>> = {
  ru: {
    hint: 'Потяни вбок — гора повернётся · нажми на склон — прогноз в точке',
    aria: 'Интерактивный рельеф горы',
    axis: 'высота · м',
    probe: 'Зонд',
  },
  en: EN,
  de: {
    hint: 'Seitlich ziehen, 360° drehen · Tippen zum Messen',
    aria: 'Interaktives Bergrelief',
    axis: 'Höhe · m',
    probe: 'Messpunkt',
  },
  fr: {
    hint: 'Glisse pour tourner à 360° · touche pour sonder',
    aria: 'Relief de montagne interactif',
    axis: 'alt. · m',
    probe: 'Sonde',
  },
  it: {
    hint: 'Trascina per ruotare di 360° · tocca per sondare',
    aria: 'Rilievo montano interattivo',
    axis: 'quota · m',
    probe: 'Sonda',
  },
};

export function labelsFor(lang: string): Labels {
  return LABELS[lang] ?? EN;
}

const NBSP = '\u00a0';

export function formatElev(m: number, lang: string): string {
  const n = Math.round(m);
  return lang === 'ru' ? `${n}${NBSP}м` : `${n}${NBSP}m`;
}

export function formatTemp(t: number): string {
  const n = Math.round(t);
  return (n > 0 ? `+${n}` : `${n}`) + '°';
}
