import { useT } from '@/shared/i18n';
import type { Project } from '../model/types';
import './project-icon.css';

export function ProjectIcon({ project }: { project: Project }) {
  const t = useT();
  const { icon } = project;
  const title = t(project.title);
  if ('src' in icon) {
    return (
      <img className="app-icon" src={icon.src} alt={t(`Иконка ${title}`, `${title} icon`)} width={72} height={72} />
    );
  }
  return (
    <div className="app-icon text-icon" aria-hidden="true">
      {icon.text}
    </div>
  );
}
