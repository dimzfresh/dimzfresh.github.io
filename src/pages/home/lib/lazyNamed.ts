import { lazy, type ComponentType } from 'react';

type PropsOf<C> = C extends ComponentType<infer P> ? P : never;

const loaders: (() => Promise<unknown>)[] = [];

/** Ленивый именованный экспорт; загрузчик запоминается для фоновой подгрузки. */
export function lazyNamed<M, K extends keyof M>(load: () => Promise<M>, key: K) {
  loaders.push(load);
  return lazy(() => load().then((module) => ({ default: module[key] as ComponentType<PropsOf<M[K]>> })));
}

export function preloadLazyModules() {
  for (const load of loaders) void load();
}
