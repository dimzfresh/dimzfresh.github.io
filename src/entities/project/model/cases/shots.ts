import { asset } from '@/shared/config';
import { tx } from '@/shared/i18n';

type Shot = [file: string, ru: string, en: string];

export const shots = (prefix: string, names: Shot[]) =>
  names.map(([file, ru, en]) => ({ src: asset(`${prefix}${file}.jpg`), alt: tx(ru, en) }));
