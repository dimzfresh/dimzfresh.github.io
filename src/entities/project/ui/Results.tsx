import { useT } from '@/shared/i18n';
import { Reveal } from '@/shared/ui';
import type { Project } from '../model/types';

export function Results({ results }: { results: NonNullable<Project['results']> }) {
  const t = useT();
  return (
    <Reveal as="section" className="results" aria-label={t(results.title)}>
      <p className="kicker">{t(results.title)}</p>
      <dl>
        {results.items.map((m) => (
          <div key={m.label.ru}>
            <dt>{t(m.value)}</dt>
            <dd>{t(m.label)}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
