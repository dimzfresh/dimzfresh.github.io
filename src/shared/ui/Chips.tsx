import { Reveal } from './Reveal';

export function Chips({ items, label }: { items: string[]; label?: string }) {
  return (
    <Reveal as="ul" className="chips" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </Reveal>
  );
}
