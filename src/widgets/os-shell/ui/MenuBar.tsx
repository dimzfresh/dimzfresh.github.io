import { site } from '@/shared/config';
import { useT } from '@/shared/i18n';
import type { AppGroups } from '../model/groups';
import type { OpenApp } from '../model/types';
import { AppIcon, Clock, LangSwitch } from '@/shared/ui';
import { Menu } from './Menu';
import './MenuBar.css';

export function MenuBar({
  groups,
  focusedTitle,
  onOpen,
}: {
  groups: AppGroups;
  focusedTitle: string | null;
  onOpen: OpenApp;
}) {
  const t = useT();
  const { projects, system } = groups;

  return (
    <div className="menubar">
      <div className="mb-left">
        <Menu.Group>
          <Menu.Root id="mb-menu-os">
            <Menu.Trigger className="mb-item mb-logo" openClassName="on">
              <span className="mb-mark" aria-hidden="true" />
              {site.os}
            </Menu.Trigger>
            <Menu.Content className="mb-menu">
              <Menu.Item onSelect={() => onOpen('about')}>{t('О нас', 'About us')}</Menu.Item>
              <Menu.Item onSelect={() => onOpen('readme')}>{t('Как сделан сайт', 'How this site is built')}</Menu.Item>
              <hr />
              {system
                .filter((a) => a.id !== 'about' && a.id !== 'readme')
                .map((a) => (
                  <Menu.Item key={a.id} onSelect={() => onOpen(a.id)}>
                    {t(a.title)}
                  </Menu.Item>
                ))}
            </Menu.Content>
          </Menu.Root>
          {focusedTitle && <span className="mb-item mb-app">{focusedTitle}</span>}
          <span className="mb-anchor">
            <Menu.Root id="mb-menu-projects">
              <Menu.Trigger className="mb-item" openClassName="on">
                {t('Проекты', 'Projects')}
              </Menu.Trigger>
              <Menu.Content className="mb-menu mb-menu-projects">
                {projects.map((a) => (
                  <Menu.Item key={a.id} onSelect={() => onOpen(a.id)}>
                    <AppIcon icon={a.icon} size={22} />
                    {t(a.title)}
                    <small>{t(a.label)}</small>
                  </Menu.Item>
                ))}
              </Menu.Content>
            </Menu.Root>
          </span>
        </Menu.Group>
        <button type="button" className="mb-item" onClick={() => onOpen('services')}>
          {t('Услуги', 'Services')}
        </button>
        <button type="button" className="mb-item" onClick={() => onOpen('messages')}>
          {t('Контакты', 'Contact')}
        </button>
      </div>
      <div className="mb-right">
        <a
          className="mb-item mb-status"
          href={site.telegram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t(
            'Берём новые проекты — написать в Telegram (откроется в новой вкладке)',
            'Taking on new projects — message on Telegram (opens in a new tab)',
          )}
        >
          <span className="dot" aria-hidden="true" />
          {t('Берём новые проекты', 'Taking on new projects')}
        </a>
        <LangSwitch />
        <span className="mb-item mb-clock">
          <span className="mb-day">
            <Clock date={{ weekday: 'short', day: 'numeric', month: 'short' }} />
          </span>{' '}
          <Clock />
        </span>
      </div>
    </div>
  );
}
