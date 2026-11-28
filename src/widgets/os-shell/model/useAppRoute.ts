import { useEffect, useEffectEvent } from 'react';
import { site } from '@/shared/config';
import { useT } from '@/shared/i18n';
import type { AppGroups } from './groups';
import type { AppDef, AppId } from './types';

export function writeAppHash(id: AppId | null, state: unknown = history.state) {
  const url = `${location.pathname}${location.search}${id ? `#${id}` : ''}`;
  if (url !== `${location.pathname}${location.search}${location.hash}`) history.replaceState(state, '', url);
}

export const appFromHash = (groups: AppGroups) => groups.byId.get(location.hash.slice(1));

export function useHashNavigation(groups: AppGroups, onOpen: (id: AppId) => void) {
  const open = useEffectEvent(onOpen);
  useEffect(() => {
    const onHashChange = () => {
      const app = appFromHash(groups);
      if (app) open(app.id);
    };
    addEventListener('hashchange', onHashChange);
    return () => removeEventListener('hashchange', onHashChange);
  }, [groups]);
}

export function useAppDocumentTitle(app: AppDef | undefined) {
  const t = useT();
  const title = app ? `${t(app.title)} · ${site.os}` : t(site.title);
  useEffect(() => {
    document.title = title;
  }, [title]);
}
