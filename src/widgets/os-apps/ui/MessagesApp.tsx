import { site, telegramWith } from '@/shared/config';
import { useT, type Text } from '@/shared/i18n';
import { Avatar } from '@/shared/ui';
import { useChatReveal } from '../model/useChatReveal';
import './apps.css';

const greeting: Text[] = [
  {
    ru: `Привет! Я Дмитрий, основатель студии ${site.studio} 👋`,
    en: `Hi! I'm Dmitrii, founder of ${site.studio} studio 👋`,
  },
  {
    ru: 'Мы делаем мобильные и веб-приложения с бэкендом под ключ, проводим продуктовые аудиты и консультируем по архитектуре и AI.',
    en: 'We build turnkey mobile and web apps, backend included, run product audits and consult on architecture and AI.',
  },
  {
    ru: 'Расскажите, что вы делаете, на каком этапе проект и какие сроки. Предложим формат работы.',
    en: "Tell us what you're building, what stage it's at and your timeline. We'll suggest how to work together.",
  },
];

const topics: Text[] = [
  { ru: 'Продукт под ключ', en: 'Turnkey product' },
  { ru: 'Продуктовый аудит', en: 'Product audit' },
  { ru: 'Технический консалтинг', en: 'Technical consulting' },
  { ru: 'AI-функция', en: 'AI feature' },
  { ru: 'Интеграция с 1С', en: 'ERP integrations (incl. 1C)' },
];

export function MessagesApp() {
  const t = useT();
  const { visible, isTyping, isComplete } = useChatReveal(greeting.length);

  return (
    <div className="msgs">
      <header className="msgs-head">
        <Avatar size={40} />
        <div>
          <b>{t(site.name)}</b>
          <small>
            <span className="dot" aria-hidden="true" /> {t('отвечаем в течение дня', 'we reply within a day')}
          </small>
        </div>
      </header>
      <div className="msgs-feed" aria-live="polite">
        {greeting.slice(0, visible).map((m) => (
          <p className="bubble" key={m.ru}>
            {t(m)}
          </p>
        ))}
        {isTyping && (
          <p className="bubble typing">
            <span className="visually-hidden">{t('Печатает…', 'Typing…')}</span>
            <i aria-hidden="true" />
            <i aria-hidden="true" />
            <i aria-hidden="true" />
          </p>
        )}
        {isComplete && (
          <div className="msgs-replies">
            {topics.map((topic, index) => (
              <a
                key={topic.ru}
                className="reply"
                style={{ '--i': index }}
                href={telegramWith(t(`Здравствуйте! Интересует: ${topic.ru}`, `Hi! I'm interested in: ${topic.en}`))}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(topic)}
              </a>
            ))}
          </div>
        )}
      </div>
      <footer className="msgs-foot">
        <a className="msgs-input" href={site.telegram} target="_blank" rel="noopener noreferrer">
          {t('Написать в Telegram ↗', 'Open Telegram chat ↗')}
        </a>
        <a className="msgs-alt" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <a className="msgs-alt" href={site.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
      </footer>
    </div>
  );
}
