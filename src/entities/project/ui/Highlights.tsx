import { useT } from '@/shared/i18n';
import { Reveal } from '@/shared/ui';
import type { Highlight } from '../model/types';

export function Highlights({ items }: { items: Highlight[] }) {
  const t = useT();
  return (
    <div className="did">
      {items.map((h) => (
        <Reveal key={h.title.ru}>
          <b>{t(h.title)}</b>
          <p>{t(h.text)}</p>
        </Reveal>
      ))}
    </div>
  );
}
