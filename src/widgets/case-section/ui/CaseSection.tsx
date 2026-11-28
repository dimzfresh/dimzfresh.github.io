import type { ReactNode } from 'react';
import { FactsRow, Highlights, ProjectIcon, Results, type Project } from '@/entities/project';
import { telegramWith } from '@/shared/config';
import { useT } from '@/shared/i18n';
import { BrowserFrame, Chips, CtaButton, Reveal, Strip } from '@/shared/ui';
import './case.css';
import './case-themes.css';
import { loadFonts } from '@/shared/lib/fonts';

loadFonts('plex', 'nunito');

export function CaseSection({ project, showcase }: { project: Project; showcase: ReactNode }) {
  const p = project;
  const t = useT();
  const title = t(p.title);
  return (
    <section className={`case case-${p.theme}`} data-theme={p.theme} aria-labelledby={`${p.id}-title`}>
      <div className="case-head">
        <Reveal className="case-meta">
          <ProjectIcon project={p} />
          <div>
            <p className="kicker">{t(p.kicker)}</p>
            <h2 id={`${p.id}-title`}>{title}</h2>
          </div>
        </Reveal>
        <Reveal as="p" className="lead">
          {t(p.lead)}
        </Reveal>
      </div>

      <FactsRow facts={p.facts} />
      {p.results && <Results results={p.results} />}
      <Reveal className="showcase-slot">{showcase}</Reveal>
      <Highlights items={p.highlights} />

      <Strip label={t(`Экраны ${title}`, `${title} screens`)}>
        {p.screens.map((s) => (
          <img key={s.src} src={s.src} alt={t(s.alt)} loading="lazy" decoding="async" draggable={false} />
        ))}
        {p.landing && (
          <figure className="landing-card">
            <BrowserFrame>
              <img
                src={p.landing.src}
                alt={t(`Лендинг ${title}`, `${title} landing page`)}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </BrowserFrame>
            <figcaption>{t(p.landing.caption)}</figcaption>
          </figure>
        )}
      </Strip>

      <footer className="case-stack">
        <p className="kicker">{t('Стек', 'Stack')}</p>
        <Chips items={p.stack} label={t(`Стек ${title}`, `${title} stack`)} />
      </footer>

      <Reveal as="aside" className="case-cta" aria-label={t('Обсудить похожий проект', 'Discuss a similar project')}>
        <div>
          <p className="kicker">{t('Если задача похожа', 'If your idea is similar')}</p>
          <h3>{t('Сделаем похожий продукт для вас', "We'll build something similar for you")}</h3>
          <p>
            {t(
              'Расскажите идею. Ответим в течение дня и предложим план, сроки и команду.',
              "Tell us your idea. We'll reply within a day with a plan, timeline and team.",
            )}
          </p>
        </div>
        <CtaButton
          href={telegramWith(
            t(`Здравствуйте! Хочу продукт как ${title}. Идея: `, `Hi! I'd like a product like ${title}. The idea: `),
          )}
        >
          {t('Хочу так же', 'I want one like this')}
        </CtaButton>
      </Reveal>
    </section>
  );
}
