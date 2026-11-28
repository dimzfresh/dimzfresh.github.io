import { useT } from '@/shared/i18n';
import './apps.css';

export function BrowserApp() {
  const t = useT();
  const url = `${import.meta.env.BASE_URL}seance/`;
  return (
    <div className="browser-app">
      <div className="ba-bar">
        <span className="ba-url">séance.store</span>
        <a className="ba-open" href={url} target="_blank" rel="noopener noreferrer">
          {t('Открыть во вкладке ↗', 'Open in a new tab ↗')}
        </a>
      </div>
      <iframe src={url} title={t('Веб-магазин SÉANCE', 'SÉANCE web store')} loading="lazy" />
    </div>
  );
}
