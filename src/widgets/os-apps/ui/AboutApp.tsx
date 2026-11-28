import { site } from '@/shared/config';
import { useT } from '@/shared/i18n';
import { AppIcon, Avatar } from '@/shared/ui';
import './apps.css';

const formats = [
  {
    title: { ru: 'Продукт под ключ', en: 'Turnkey product' },
    sub: { ru: 'Исследование, дизайн, разработка, запуск', en: 'Research, design, development, launch' },
  },
  {
    title: { ru: 'Продуктовый аудит', en: 'Product audit' },
    sub: { ru: 'Воронка, удержание, монетизация', en: 'Funnel, retention, monetization' },
  },
  {
    title: { ru: 'Технический консалтинг', en: 'Technical consulting' },
    sub: { ru: 'CTO на время, архитектура, команда', en: 'Interim CTO, architecture, team' },
  },
];

export function AboutApp({ onOpen }: { onOpen: (id: 'messages' | 'services') => void }) {
  const t = useT();
  return (
    <div className="contact-card">
      <aside className="cc-side">
        <header className="cc-head">
          <Avatar size={132} ring />
          <h2 className="cc-name">{t(site.name)}</h2>
          <p className="cc-role">{site.role}</p>
          <p className="cc-studio">{t(site.founder)}</p>
          <p className="cc-years">
            {t(site.experience)} · {site.focus.join(' · ')}
          </p>
          <span className="cc-status">
            <i aria-hidden="true" />
            {t('Берём новые проекты', 'Taking on new projects')}
          </span>
        </header>

        <nav className="cc-actions" aria-label={t('Быстрые действия', 'Quick actions')}>
          <a href={site.telegram} target="_blank" rel="noopener noreferrer">
            <span>
              <AppIcon icon={{ kind: 'icon', name: 'telegram', tint: 'telegram' }} size={44} />
            </span>
            Telegram
          </a>
          <a href={`mailto:${site.email}`}>
            <span>
              <AppIcon icon={{ kind: 'icon', name: 'mail', tint: 'mail' }} size={44} />
            </span>
            {t('Почта', 'Email')}
          </a>
          <button type="button" onClick={() => onOpen('messages')}>
            <span>
              <AppIcon icon={{ kind: 'icon', name: 'messages', tint: 'green' }} size={44} />
            </span>
            {t('Сообщения', 'Messages')}
          </button>
          <button type="button" onClick={() => onOpen('services')}>
            <span>
              <AppIcon icon={{ kind: 'icon', name: 'services', tint: 'orange' }} size={44} />
            </span>
            {t('Услуги', 'Services')}
          </button>
        </nav>
      </aside>

      <div className="cc-main">
        <p className="cc-pitch">
          {t(site.tagline.lead)}
          <em>{t(site.tagline.accent)}</em>
        </p>
        <p className="cc-text">
          {t(site.pitch)}{' '}
          {t(
            'Берём на себя дизайн, приложения для iOS и Android, веб, бэкенд и AI-функции. Помогаем с запуском и аналитикой.',
            'We do design, iOS, Android, web, backend and AI features, and help with launch and analytics.',
          )}
        </p>

        <section className="cc-group cc-formats">
          <h2>{t('Форматы работы', 'Ways to work with us')}</h2>
          <ul>
            {formats.map((f) => (
              <li key={f.title.ru}>
                <button type="button" className="cc-row" onClick={() => onOpen('services')}>
                  <div>
                    <b>{t(f.title)}</b>
                    <small>{t(f.sub)}</small>
                  </div>
                  <span aria-hidden="true">›</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="cc-group">
          <h2>{t('Опыт', 'Experience')}</h2>
          <ul className="cc-exp">
            <li className="cc-years-row">
              <div>
                <b>{t(`${site.years} лет`, `${site.years} years`)}</b>
                <small>
                  {t('в IT: мобильная и веб-разработка, продукт', 'in IT: mobile & web development, product')}
                </small>
              </div>
            </li>
            <li className="cc-label-row">
              <small>{t('Опыт в продуктах', 'Product experience at')}</small>
            </li>
            <li className="cc-companies-row">
              <ul className="cc-companies">
                {site.companies.map((c) => (
                  <li key={c.ru}>
                    <b>{t(c)}</b>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </section>

        <section className="cc-group">
          <h2>{t('Контакты', 'Contacts')}</h2>
          <ul>
            <li>
              <div>
                <small>Telegram</small>
                <a href={site.telegram} target="_blank" rel="noopener noreferrer">
                  @{site.handle}
                </a>
              </div>
            </li>
            <li>
              <div>
                <small>{t('Почта', 'Email')}</small>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </li>
            <li>
              <div>
                <small>LinkedIn</small>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/{site.handle}
                </a>
              </div>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
