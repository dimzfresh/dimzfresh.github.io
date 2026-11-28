import { memo } from 'react';
import { site } from '@/shared/config';
import { useT } from '@/shared/i18n';
import { AppIcon, Avatar, Clock } from '@/shared/ui';
import type { AppGroups } from '../model/groups';
import type { AppId } from '../model/types';
import './HomeScreen.css';

export const HomeScreen = memo(function HomeScreen({
  groups,
  inert,
  onLaunch,
}: {
  groups: AppGroups;
  inert: boolean;
  onLaunch: (id: AppId, from: HTMLElement) => void;
}) {
  const t = useT();
  const latest = groups.projects[0];

  return (
    <>
      <section className="m-widgets" inert={inert} aria-label={t('Виджеты', 'Widgets')}>
        <figure className="m-wg">
          <div className="ios-wg wg-profile">
            <div className="wgp-head">
              <span className="wgp-ava">
                <Avatar size={66} />
                <i aria-hidden="true" />
              </span>
              <div>
                <b>{t(site.name)}</b>
                <small>{site.role}</small>
                <small>{t(site.founder)}</small>
                <small className="wgp-years">{t(site.experience)}</small>
              </div>
            </div>
            <h1 className="wgp-quote">
              {t(site.tagline.lead)}
              <em>{t(site.tagline.accent)}</em>
            </h1>
            <div className="wgp-actions">
              <a className="pill accent" href={site.telegram} target="_blank" rel="noopener noreferrer">
                {t('Обсудить проект', 'Discuss a project')}
              </a>
              <a
                className="pill"
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Telegram: @${site.handle}`}
              >
                @{site.handle}
              </a>
            </div>
          </div>
          <figcaption aria-hidden="true" />
        </figure>
        <figure className="m-wg">
          <a
            className="ios-wg wg-status"
            href={site.telegram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(
              'Берём новые проекты — написать в Telegram',
              'Taking on new projects — message us on Telegram',
            )}
          >
            <small>
              <Clock date={{ weekday: 'long' }} />
            </small>
            <b>
              <Clock />
            </b>
            <span>
              <i aria-hidden="true" />
              {t('Берём новые проекты', 'Taking on new projects')}
            </span>
            <em>{t('Отвечаем в течение дня', 'We reply within a day')}</em>
          </a>
          <figcaption>{t('Статус', 'Status')}</figcaption>
        </figure>
        {latest && (
          <figure className="m-wg">
            <button type="button" className="ios-wg wg-latest" onClick={(e) => onLaunch(latest.id, e.currentTarget)}>
              <AppIcon icon={latest.icon} size={46} />
              <small>{t('Новый проект', 'Latest project')}</small>
              <b>{t(latest.title)}</b>
              <span>{t(latest.label)}</span>
            </button>
            <figcaption>{t('Новое', 'New')}</figcaption>
          </figure>
        )}
      </section>
      {(
        [
          [t('Проекты', 'Projects'), groups.projects],
          [t('Работа с нами', 'Work with us'), groups.mobileFolder],
        ] as const
      ).map(([title, list]) => (
        <section className="m-folder" key={title} inert={inert} aria-label={title}>
          <h2>{title}</h2>
          <ul className="m-grid">
            {list.map((a) => (
              <li key={a.id}>
                <button type="button" onClick={(e) => onLaunch(a.id, e.currentTarget)}>
                  <AppIcon icon={a.icon} size={60} />
                  <span>{t(a.title)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <nav className="m-dock" inert={inert} aria-label={t('Док', 'Dock')}>
        {groups.mobileDock.map((a) => (
          <button type="button" key={a.id} onClick={(e) => onLaunch(a.id, e.currentTarget)} aria-label={t(a.title)}>
            <AppIcon icon={a.icon} size={56} />
          </button>
        ))}
        <a href={`mailto:${site.email}`} aria-label={t(`Почта: ${site.email}`, `Email: ${site.email}`)}>
          <AppIcon icon={{ kind: 'icon', name: 'mail', tint: 'mail' }} size={56} />
        </a>
        <a href={site.telegram} target="_blank" rel="noopener noreferrer" aria-label={`Telegram: @${site.handle}`}>
          <AppIcon icon={{ kind: 'icon', name: 'telegram', tint: 'telegram' }} size={56} />
        </a>
      </nav>
    </>
  );
});
