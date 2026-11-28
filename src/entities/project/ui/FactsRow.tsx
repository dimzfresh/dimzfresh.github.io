import { useT } from '@/shared/i18n';
import { Reveal } from '@/shared/ui';
import type { Fact } from '../model/types';

export function FactsRow({ facts }: { facts: Fact[] }) {
  const t = useT();
  return (
    <Reveal as="dl" className="facts-row">
      {facts.map((f) => (
        <div key={f.label.ru}>
          <dt>{t(f.label)}</dt>
          <dd>{t(f.value)}</dd>
        </div>
      ))}
    </Reveal>
  );
}
