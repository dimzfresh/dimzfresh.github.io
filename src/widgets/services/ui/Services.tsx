import { telegramWith } from '@/shared/config';
import { useT } from '@/shared/i18n';
import { AppIcon, CtaButton, Reveal } from '@/shared/ui';
import { featuredService as featured, otherServices as rest } from '../model/services';
import './services.css';

export function Services() {
  const t = useT();

  return (
    <section className="services" data-theme="ink" aria-labelledby="services-title">
      <header className="store-head">
        <p className="eyebrow">{t('Чем могу помочь', 'How I can help')}</p>
        <Reveal as="h2" className="sec-title" id="services-title">
          {t('Услуги', 'Services')}
        </Reveal>
      </header>

      <Reveal as="article" className="store-feature">
        <div className="sf-art" aria-hidden="true">
          <AppIcon icon={{ kind: 'icon', name: featured.icon, tint: featured.tint }} size={120} />
          <span className="sf-orbit">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="sf-copy">
          <p className="sf-kicker">{t('Главная услуга', 'Main service')}</p>
          <h3>{t(featured.title)}</h3>
          <p>{t(featured.text)}</p>
          <div className="sf-tags">
            {featured.tags.map((tag) => (
              <span key={tag.ru}>{t(tag)}</span>
            ))}
          </div>
          <CtaButton>{t(featured.cta)}</CtaButton>
        </div>
      </Reveal>

      <ul className="store-list">
        {rest.map((s) => {
          return (
            <Reveal as="li" key={s.id} className="store-row">
              <AppIcon icon={{ kind: 'icon', name: s.icon, tint: s.tint }} size={64} />
              <div className="sr-text">
                <b>{t(s.title)}</b>
                <p>{t(s.text)}</p>
                <span className="sr-tags">{s.tags.map((tag) => t(tag)).join(' · ')}</span>
              </div>
              <a
                className="get"
                href={telegramWith(
                  t(`Здравствуйте! Интересует: ${s.title.ru}`, `Hi! I'm interested in: ${s.title.en}`),
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t('Обсудить', 'Discuss')}: ${t(s.title)}`}
                title={t(s.cta)}
              >
                {t('Обсудить', 'Discuss')}
              </a>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
