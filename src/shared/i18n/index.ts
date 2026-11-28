import { useMemo, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { mediaMatches, reducedMotionQuery } from '@/shared/lib/media';
import { readStorage, writeStorage } from '@/shared/lib/storage';

export type Lang = 'ru' | 'en';
export type Text = {
  ru: string;
  en: string;
};

export const tx = (ru: string, en: string): Text => ({ ru, en });
export const same = (s: string): Text => ({ ru: s, en: s });

const KEY = 'freshos.lang';
const listeners = new Set<() => void>();

function detect(): Lang {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'ru' || q === 'en') return q;
    const saved = readStorage(KEY);
    if (saved === 'ru' || saved === 'en') return saved;
  } catch {
    /* приватный режим */
  }
  return /^(ru|uk|be|kk)\b/i.test(navigator.language || 'ru') ? 'ru' : 'en';
}

let current: Lang = typeof window === 'undefined' ? 'ru' : detect();
if (typeof document !== 'undefined') document.documentElement.lang = current;

let target: Lang = current;

function commit(lang: Lang, persist = true) {
  current = target = lang;
  if (persist) writeStorage(KEY, lang);
  document.documentElement.lang = lang;
  listeners.forEach((l) => l());
}

export function setLang(lang: Lang) {
  if (lang === target) return;
  target = lang;
  const apply = () => {
    if (target !== current) commit(target);
  };
  if ('startViewTransition' in document && !mediaMatches(reducedMotionQuery))
    document.startViewTransition(() => flushSync(apply));
  else apply();
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};
if (typeof window !== 'undefined')
  addEventListener('storage', (e) => {
    if (e.key === KEY && (e.newValue === 'ru' || e.newValue === 'en') && e.newValue !== current) {
      commit(e.newValue, false);
    }
  });

export function useLang(): Lang {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => 'ru',
  );
}

export const localeOf = (lang: Lang) => (lang === 'en' ? 'en-GB' : 'ru-RU');
export const useLocale = () => localeOf(useLang());

export function useT() {
  const lang = useLang();
  return useMemo(() => translate(lang), [lang]);
}

type RuForms = [one: string, few: string, many: string];
type EnForms = [one: string, other: string];

export function pluralFor(lang: Lang, n: number, ru: RuForms, en: EnForms) {
  if (lang === 'en') return n === 1 ? en[0] : en[1];
  const m10 = n % 10,
    m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return ru[0];
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return ru[1];
  return ru[2];
}

export type Translate = {
  (ru: string, en: string): string;
  (text: Text): string;
};

function translate(lang: Lang): Translate {
  function t(ru: string, en: string): string;
  function t(text: Text): string;
  function t(textOrRu: string | Text, en?: string) {
    if (typeof textOrRu !== 'string') return textOrRu[lang];
    return lang === 'en' ? (en ?? textOrRu) : textOrRu;
  }
  return t;
}

export function useI18n() {
  const lang = useLang();
  return useMemo(
    () => ({
      lang,
      locale: localeOf(lang),
      t: translate(lang),
      plural: (n: number, ru: RuForms, en: EnForms) => pluralFor(lang, n, ru, en),
    }),
    [lang],
  );
}
