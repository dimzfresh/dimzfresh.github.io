import { useCallback } from 'react';
import { type Lang, useLang } from '@/shared/i18n';
import type { PricePartKey, Product } from '../model/products';

const rubFormatters: Record<Lang, (amount: number) => string> = {
  ru: (amount) => `${amount.toLocaleString('ru-RU').replace(/\s/g, ' ')} ₽`,
  en: (amount) => `₽${amount.toLocaleString('en-US')}`,
};

export const formatRub = (lang: Lang, amount: number) => rubFormatters[lang](amount);

export function useFormatRub() {
  const lang = useLang();
  return useCallback((amount: number) => formatRub(lang, amount), [lang]);
}

export const pricePart = (product: Product, key: PricePartKey) =>
  Math.round((product.price * product.split[key]) / 100 / 10) * 10;
