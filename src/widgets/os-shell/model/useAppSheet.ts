import { useCallback, useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { mediaMatches, reducedMotionQuery } from '@/shared/lib/media';
import { animateSheetClose, animateSheetOpen, resetSheetStyle } from '../lib/sheetMotion';
import type { AppGroups } from './groups';
import type { AppContext, AppId } from './types';
import { appFromHash, useAppDocumentTitle, writeAppHash } from './useAppRoute';

type SheetHistoryState = { sheet: AppId };
const isSheetEntry = (state: unknown): state is SheetHistoryState =>
  typeof state === 'object' && state !== null && 'sheet' in state;

export function useAppSheet(groups: AppGroups) {
  const [openId, setOpenId] = useState<AppId | null>(() => appFromHash(groups)?.id ?? null);
  const app = openId ? groups.byId.get(openId) : undefined;
  const sheetRef = useRef<HTMLDivElement>(null);
  const origin = useRef<DOMRect | null>(null);
  const launcher = useRef<HTMLElement | null>(null);
  const closing = useRef<Animation | null>(null);
  const restoreFocusAfterBack = useRef(false);

  const cancelClosing = useCallback(() => {
    const animation = closing.current;
    if (!animation) return;
    closing.current = null;
    animation.onfinish = null;
    animation.cancel();
    if (sheetRef.current) resetSheetStyle(sheetRef.current);
  }, []);

  const showWithoutOrigin = useCallback(
    (id: AppId) => {
      cancelClosing();
      origin.current = null;
      launcher.current = null;
      setOpenId(id);
    },
    [cancelClosing],
  );

  const launch = useCallback(
    (id: AppId, from: HTMLElement) => {
      cancelClosing();
      launcher.current = from;
      origin.current = from.querySelector('.app-ic')?.getBoundingClientRect() ?? from.getBoundingClientRect();
      if (!isSheetEntry(history.state))
        history.pushState(
          { sheet: id } satisfies SheetHistoryState,
          '',
          `${location.pathname}${location.search}#${id}`,
        );
      setOpenId(id);
    },
    [cancelClosing],
  );

  const closeNow = useCallback((restoreFocus: boolean) => {
    if (closing.current) return;
    const sheet = sheetRef.current;
    const finish = () => {
      setOpenId(null);
      if (restoreFocus) launcher.current?.focus({ preventScroll: true });
    };
    if (!sheet || mediaMatches(reducedMotionQuery)) {
      finish();
      return;
    }
    sheet.classList.add('closing');
    const animation = animateSheetClose(sheet, origin.current);
    closing.current = animation;
    animation.onfinish = () => {
      closing.current = null;
      flushSync(finish);
      animation.cancel();
      resetSheetStyle(sheet);
    };
  }, []);

  const close = useCallback(
    (restoreFocus = false) => {
      if (isSheetEntry(history.state)) {
        restoreFocusAfterBack.current = restoreFocus;
        history.back();
        return;
      }
      closeNow(restoreFocus);
    },
    [closeNow],
  );

  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    if (!openId || !sheet) return;
    sheet.querySelector<HTMLElement>('.m-close')?.focus({ preventScroll: true });
    if (!mediaMatches(reducedMotionQuery)) animateSheetOpen(sheet, origin.current);
  }, [openId]);

  const onHashChange = useEffectEvent(() => {
    const target = appFromHash(groups);
    if (target) showWithoutOrigin(target.id);
  });
  const onPopState = useEffectEvent(() => {
    if (appFromHash(groups)) return;
    const restoreFocus = restoreFocusAfterBack.current;
    restoreFocusAfterBack.current = false;
    closeNow(restoreFocus);
  });
  useEffect(() => {
    const hash = () => onHashChange();
    const pop = () => onPopState();
    addEventListener('hashchange', hash);
    addEventListener('popstate', pop);
    return () => {
      removeEventListener('hashchange', hash);
      removeEventListener('popstate', pop);
    };
  }, []);

  useEffect(() => {
    writeAppHash(openId);
  }, [openId]);
  useAppDocumentTitle(app);

  const onEscape = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === 'Escape') close(true);
  });
  useEffect(() => {
    if (!app) return;
    document.body.style.overflow = 'hidden';
    const listener = (e: KeyboardEvent) => onEscape(e);
    addEventListener('keydown', listener);
    return () => {
      removeEventListener('keydown', listener);
      document.body.style.overflow = '';
    };
  }, [app]);

  const ctx = useMemo<AppContext>(() => ({ open: showWithoutOrigin }), [showWithoutOrigin]);

  return { app, sheetRef, launch, close, ctx };
}
