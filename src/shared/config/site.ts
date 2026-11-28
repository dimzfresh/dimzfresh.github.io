import { same, tx, type Text } from '@/shared/i18n';

export const site = {
  os: 'freshApps',
  handle: 'dimzfresh',
  studio: 'freshApps',
  name: tx('Дмитрий Зябликов', 'Dmitrii Ziablikov'),
  title: tx('freshApps · Дмитрий Зябликов', 'freshApps · Dmitrii Ziablikov'),
  role: 'Fullstack Product Engineer',
  years: '10+',
  focus: ['Mobile', 'Web', 'Backend', 'AI'],
  telegram: 'https://t.me/dimzfresh',
  email: 'dimzfresh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dimzfresh',
  github: 'https://github.com/dimzfresh',
  founder: tx('основатель студии freshApps', 'founder of freshApps studio'),
  experience: tx('10+ лет в IT', '10+ years in IT'),
  tagline: {
    lead: tx('Создаём продукты — ', 'We build products — '),
    accent: tx('от идеи до релиза', 'from idea to release'),
  },
  pitch: tx(
    'Делаем мобильные и веб-приложения с бэкендом под ключ, проводим продуктовые аудиты и консультируем по архитектуре и AI.',
    'We build turnkey mobile and web apps, backend included, run product audits and consult on architecture and AI.',
  ),
  companies: [
    tx('Рив Гош', 'Rive Gauche'),
    tx('Райффайзенбанк', 'Raiffeisenbank'),
    same('VK'),
    tx('Стартапы', 'Startups'),
  ] satisfies Text[],
} as const;

export const telegramWith = (text: string) => `${site.telegram}?text=${encodeURIComponent(text)}`;

export const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;
