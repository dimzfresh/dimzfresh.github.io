import { cn } from '@/shared/lib/cn';
import { useT } from '@/shared/i18n';
import type { AppGroups } from '../model/groups';
import type { AppDef, AppId, OpenApp } from '../model/types';
import { AppIcon } from '@/shared/ui';
import './Dock.css';

export function Dock({ groups, running, onOpen }: { groups: AppGroups; running: ReadonlySet<AppId>; onOpen: OpenApp }) {
  const t = useT();
  const item = (a: AppDef) => (
    <li key={a.id}>
      <button
        type="button"
        data-app={a.id}
        className={cn('dock-btn', running.has(a.id) && 'running')}
        onClick={(e) => onOpen(a.id, e.currentTarget.getBoundingClientRect())}
        aria-label={t(`Открыть ${a.title.ru}`, `Open ${a.title.en}`)}
      >
        <AppIcon icon={a.icon} size={52} />
        <span className="dock-tip" aria-hidden="true">
          {t(a.title)}
        </span>
      </button>
    </li>
  );
  return (
    <nav className="dock" aria-label={t('Приложения', 'Apps')}>
      <ul>
        {groups.projects.map(item)}
        <li className="dock-sep" aria-hidden="true" />
        {groups.dockSystem.map(item)}
      </ul>
    </nav>
  );
}
