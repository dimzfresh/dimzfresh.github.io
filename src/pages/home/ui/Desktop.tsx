import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useWindowManager, Window } from '@/features/window-manager';
import {
  appFromHash,
  DesktopWidgets,
  Dock,
  MenuBar,
  useAppDocumentTitle,
  useHashNavigation,
  Wallpaper,
  writeAppHash,
  type AppContext,
  type AppDef,
  type AppId,
  type OpenApp,
} from '@/widgets/os-shell';
import { useT } from '@/shared/i18n';
import { placeWindow } from '../lib/placeWindow';
import { appGroups } from '../model/apps';

const WindowBody = memo(function WindowBody({ app, ctx }: { app: AppDef; ctx: AppContext }) {
  return <>{app.render(ctx)}</>;
});

const dockIconRect = (id: AppId) =>
  document.querySelector(`.dock-btn[data-app="${id}"]`)?.getBoundingClientRect() ?? null;

export function Desktop() {
  const t = useT();
  const [initialApp] = useState(() => appFromHash(appGroups) ?? appGroups.byId.get('about'));
  const { windows, focusedId, actions } = useWindowManager<AppId>(
    initialApp && {
      id: initialApp.id,
      rect: placeWindow(initialApp.size, 0, { width: innerWidth, height: innerHeight }),
    },
  );
  const cascade = useRef(1);
  const [openings, setOpenings] = useState<Partial<Record<AppId, { origin: DOMRect | null; autoFocus: boolean }>>>({});

  const open = useCallback<OpenApp>(
    (id, origin) => {
      const app = appGroups.byId.get(id);
      if (!app) return;
      setOpenings((prev) => ({ ...prev, [id]: { origin: origin ?? dockIconRect(id), autoFocus: true } }));
      actions.open(id, placeWindow(app.size, cascade.current++, { width: innerWidth, height: innerHeight }));
      writeAppHash(id);
    },
    [actions],
  );
  const ctx = useMemo<AppContext>(() => ({ open: (id) => open(id) }), [open]);

  const closeWindow = useCallback(
    (id: AppId) => {
      const focusWasInside = !!document.activeElement?.closest('.os-win');
      actions.close(id);
      writeAppHash(null);
      if (focusWasInside)
        document.querySelector<HTMLElement>(`.dock-btn[data-app="${id}"]`)?.focus({ preventScroll: true });
    },
    [actions],
  );

  useEffect(() => {
    if (initialApp) writeAppHash(initialApp.id);
  }, [initialApp]);
  useHashNavigation(appGroups, (id) => open(id));

  const running: ReadonlySet<AppId> = new Set(
    Object.values(windows).flatMap((w) => (w && w.status !== 'closed' ? [w.id] : [])),
  );
  const focusedApp = focusedId ? appGroups.byId.get(focusedId) : undefined;
  useAppDocumentTitle(focusedApp);

  return (
    <main className="os">
      <Wallpaper />
      <MenuBar groups={appGroups} focusedTitle={focusedApp ? t(focusedApp.title) : null} onOpen={open} />
      <DesktopWidgets projects={appGroups.projects} onOpen={open} />
      {appGroups.all.map((app) => {
        const win = windows[app.id];
        if (!win || win.status === 'closed') return null;
        return (
          <Window
            key={app.id}
            win={win}
            title={t(app.title)}
            theme={app.theme}
            isFocused={focusedId === app.id}
            origin={openings[app.id]?.origin ?? null}
            autoFocus={openings[app.id]?.autoFocus ?? false}
            actions={actions}
            onClose={closeWindow}
          >
            <WindowBody app={app} ctx={ctx} />
          </Window>
        );
      })}
      <Dock groups={appGroups} running={running} onOpen={open} />
    </main>
  );
}
