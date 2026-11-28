import { Suspense, type ReactNode } from 'react';
import { useT } from '@/shared/i18n';
import { ErrorBoundary } from '@/shared/ui';
import './lazy-app.css';

function LoadError() {
  const t = useT();
  return (
    <div className="app-error" role="alert">
      <p>{t('Не удалось загрузить приложение.', 'The app failed to load.')}</p>
      <button type="button" className="btn ghost" onClick={() => location.reload()}>
        {t('Обновить страницу', 'Reload the page')}
      </button>
    </div>
  );
}

/** Содержимое окна из ленивого чанка: заглушка на время загрузки и понятная ошибка, если чанк не пришёл. */
export function LazyApp({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary fallback={() => <LoadError />} onError={(error) => console.error('App chunk failed:', error)}>
      <Suspense fallback={<div className="app-loading" aria-busy="true" />}>{children}</Suspense>
    </ErrorBoundary>
  );
}
