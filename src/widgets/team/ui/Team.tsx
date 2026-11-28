import { useT } from '@/shared/i18n';
import { CtaButton, Reveal } from '@/shared/ui';
import { approach, process, team } from '../model/team';
import './team.css';

export function Team() {
  const t = useT();
  return (
    <section className="team" data-theme="ink" aria-labelledby="team-title">
      <Reveal as="h2" className="sec-title" id="team-title">
        {t('Как я работаю', 'How I work')}
      </Reveal>
      <Reveal as="p" className="team-lead">
        {t(
          'Продукт и разработку веду сам — от первого созвона до релиза. Дизайнера, трафик-менеджера и узких специалистов подключаю, когда проекту это нужно.',
          'I lead product and engineering myself, from the first call to release. A designer, a traffic manager and other specialists join when the project needs them.',
        )}
      </Reveal>
      <div className="approach-row">
        {approach.map((a) => (
          <Reveal className="ap" key={a.title.ru}>
            <b>{t(a.title)}</b>
            <p>{t(a.text)}</p>
          </Reveal>
        ))}
      </div>
      <div className="team-grid">
        {team.map((m) => (
          <Reveal className="member" key={m.title.ru}>
            <b>{t(m.title)}</b>
            <em>{t(m.role)}</em>
            <p>{t(m.text)}</p>
          </Reveal>
        ))}
      </div>
      <ol className="process">
        {process.map((p, i) => (
          <Reveal as="li" key={p.title.ru}>
            <span>{i + 1}</span>
            <b>{t(p.title)}</b>
            <p>{t(p.text)}</p>
          </Reveal>
        ))}
      </ol>
      <Reveal className="team-cta">
        <CtaButton />
      </Reveal>
    </section>
  );
}
