import { site } from '@/shared/config';
import { useT, type Text, tx } from '@/shared/i18n';
import { Reveal } from '@/shared/ui';
import './colophon.css';

const facts: { k: Text; v: Text }[] = [
  { k: tx('Стек', 'Stack'), v: tx('React 19, TypeScript strict, Vite', 'React 19, strict TypeScript, Vite') },
  {
    k: tx('Архитектура', 'Architecture'),
    v: tx(
      'Feature-Sliced Design: app → pages → widgets → features → entities → shared',
      'Feature-Sliced Design: app → pages → widgets → features → entities → shared',
    ),
  },
  {
    k: tx('Данные', 'Data'),
    v: tx(
      'Контент отделён от UI: проекты, услуги и товары — типизированные модели, тексты на двух языках',
      'Content is separate from UI: projects, services and products are typed models, with copy in two languages',
    ),
  },
  {
    k: tx('Графика', 'Graphics'),
    v: tx(
      'Изолинии Hypso: marching squares по реальной сетке высот и рендер в canvas',
      'Hypso contours: marching squares over a real elevation grid, rendered to canvas',
    ),
  },
  {
    k: tx('Сайт и магазин', 'Site and store'),
    v: tx(
      'Портфолио и веб-магазин SÉANCE — одна кодовая база, общие сущности',
      'The portfolio and the SÉANCE web store share one codebase and common entities',
    ),
  },
  {
    k: tx('Выкладка', 'Delivery'),
    v: tx(
      'GitHub Actions: проверяем типы, собираем и деплоим на GitHub Pages',
      'GitHub Actions: we type-check, build and deploy to GitHub Pages',
    ),
  },
];

export function Colophon() {
  const t = useT();
  return (
    <section className="colophon" data-theme="ink" aria-labelledby="colophon-title">
      <div className="col-head">
        <Reveal as="h2" className="sec-title" id="colophon-title">
          {t('Этот сайт — ', 'This site is ')}
          <em>{t('тоже проект', 'a project too')}</em>
        </Reveal>
        <Reveal
          as="a"
          className="btn ghost"
          href={`${site.github}/dimzfresh.github.io`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('Исходники на GitHub ↗', 'Source on GitHub ↗')}
        </Reveal>
      </div>
      <dl className="col-grid">
        {facts.map((f) => (
          <Reveal key={f.k.ru}>
            <dt>{t(f.k)}</dt>
            <dd>{t(f.v)}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
