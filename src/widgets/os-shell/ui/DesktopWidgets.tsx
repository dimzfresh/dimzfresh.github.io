import { site } from '@/shared/config';
import { useT } from '@/shared/i18n';
import { AppIcon, Avatar, CtaButton } from '@/shared/ui';
import type { AppDef, OpenApp } from '../model/types';
import './DesktopWidgets.css';

export function DesktopWidgets({ projects, onOpen }: { projects: readonly AppDef[]; onOpen: OpenApp }) {
  const t = useT();
  return (
    <aside className="widgets" aria-label={t('Виджеты', 'Widgets')}>
      <div className="wg wg-hello">
        <div className="wg-id">
          <Avatar size={76} ring />
          <div>
            <p className="wg-k">
              {site.os} · {site.handle}
            </p>
            <p className="wg-who">
              <span>{site.role}</span>
              <span className="wg-byline">{t(site.byline)}</span>
              <span className="wg-years">
                {t(site.experience)} · {site.focus.join(' · ')}
              </span>
            </p>
          </div>
        </div>
        <h1>
          {t(site.tagline.lead)}
          <em>{t(site.tagline.accent)}</em>
        </h1>
        <p className="wg-sub">{t(site.pitch)}</p>
        <div className="wg-cta">
          <CtaButton />
          <button type="button" className="btn ghost" onClick={() => onOpen('about')}>
            {t('Обо мне', 'About me')}
          </button>
        </div>
      </div>
      <div className="wg wg-projects">
        <p className="wg-k">{t('Проекты', 'Projects')}</p>
        <ul>
          {projects.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={(e) => onOpen(p.id, e.currentTarget.querySelector('.app-ic')?.getBoundingClientRect())}
              >
                <AppIcon icon={p.icon} size={36} />
                <span>
                  <b>{t(p.title)}</b>
                  <small>{t(p.label)}</small>
                </span>
                <i aria-hidden="true">›</i>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
