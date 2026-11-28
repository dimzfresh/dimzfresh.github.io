import type { RefObject } from 'react';
import { useT } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import { useSheetDrag } from '../model/useSheetDrag';
import type { AppContext, AppDef } from '../model/types';
import './AppSheet.css';

type AppSheetProps = {
  app: AppDef | undefined;
  sheetRef: RefObject<HTMLDivElement | null>;
  ctx: AppContext;
  onClose: (restoreFocus?: boolean) => void;
};

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
  >
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export function AppSheet({ app, sheetRef, ctx, onClose }: AppSheetProps) {
  const t = useT();
  const drag = useSheetDrag(sheetRef, () => onClose());
  const closeFromButton = (e: React.MouseEvent) => onClose(e.detail === 0);

  return (
    <div
      ref={sheetRef}
      className={cn('m-sheet', app && 'on')}
      data-theme={app?.theme ?? 'ink'}
      role="dialog"
      aria-modal="true"
      aria-label={app ? t(app.title) : undefined}
      aria-hidden={!app}
    >
      {app && (
        <>
          <div className="m-sheet-top" {...drag}>
            <span className="m-grab" aria-hidden="true" />
            <b>{t(app.title)}</b>
            <button
              type="button"
              className="m-close"
              onClick={closeFromButton}
              aria-label={t('Закрыть приложение', 'Close app')}
            >
              <CloseIcon />
            </button>
          </div>
          <div className="m-sheet-body win-body">{app.render(ctx)}</div>
          <button
            type="button"
            className="m-home-bar"
            onClick={closeFromButton}
            aria-label={t('На домашний экран', 'Back to home screen')}
          >
            <span />
          </button>
        </>
      )}
    </div>
  );
}
