import { asset } from '@/shared/config';
import { tx } from '@/shared/i18n';
import { shots } from './shots';
import type { Project } from '../types';

export const calenduy: Project = {
  id: 'calenduy',
  theme: 'cal',
  title: tx('Календуй', 'Calenduy'),
  kicker: tx('Планировщик с котом', 'Planner with a cat'),
  icon: { src: asset('cal-icon.png') },
  lead: tx(
    'Приложение, которое хочется открывать. Вместо списка задач в нём кот-помощник. Он напоминает о важном, подстраивает сон под график смен и поддерживает, когда тяжело.',
    'A planner you actually want to open. Instead of a to-do list, there’s a cat companion: it reminds you what matters, fits your sleep around shift work and has your back on hard days.',
  ),
  results: {
    title: tx('В цифрах', 'By the numbers'),
    items: [
      { value: tx('6', '6'), label: tx('языков в приложении', 'languages in the app') },
      {
        value: tx('8', '8'),
        label: tx('нарядов для кота: примерьте их ниже', 'outfits for the cat: try them on below'),
      },
      {
        value: tx('3', '3'),
        label: tx(
          'части приложения: iPhone, Apple Watch и виджеты',
          'parts of the app: iPhone, Apple Watch and widgets',
        ),
      },
      {
        value: tx('0', '0'),
        label: tx('аудиофайлов: мурчание кота генерирует код', 'audio files: the cat’s purr is generated in code'),
      },
    ],
  },
  facts: [
    {
      label: tx('Зона ответственности', 'Scope'),
      value: tx('Продукт, UX/UI, iOS, watchOS, API, лендинг', 'Product, UX/UI, iOS, watchOS, API, landing page'),
    },
    {
      label: tx('Платформы', 'Platforms'),
      value: tx('iPhone · Apple Watch · виджеты · веб', 'iPhone · Apple Watch · widgets · web'),
    },
    { label: tx('Статус', 'Status'), value: tx('App Store · 6 языков', 'App Store · 6 languages') },
    { label: tx('Год', 'Year'), value: tx('2025–2026', '2025–2026') },
  ],
  showcase: 'cat',
  highlights: [
    {
      title: tx('Персонаж вместо списка', 'A character, not a list'),
      text: tx(
        'Кот говорит голосом, носит наряды, монтирует ролик из фото месяца. Удержание строим на привязанности к коту, уведомления вторичны.',
        'The cat talks, wears outfits and cuts a video from your month’s photos. We build retention on attachment to the cat; push notifications come second.',
      ),
    },
    {
      title: tx('AI с характером', 'AI with character'),
      text: tx(
        'Чат с котом на Claude через собственный бэкенд: лимиты бюджета и распознавание кризисных сообщений. Сводки дня пишутся прямо на устройстве через Apple Foundation Models.',
        'Cat chat runs on Claude through our own backend, with budget limits and crisis-message detection. Daily summaries are written on-device with Apple Foundation Models.',
      ),
    },
    {
      title: tx('Экосистема Apple', 'Across the Apple ecosystem'),
      text: tx(
        'Виджеты, Live Activity, Apple Watch, HealthKit для сна, подписки StoreKit 2 с проверкой на своём бэкенде.',
        'Widgets, Live Activity, Apple Watch, HealthKit for sleep, StoreKit 2 subscriptions verified on our own backend.',
      ),
    },
  ],
  stack: [
    'SwiftUI',
    'TCA',
    'Tuist',
    'Claude API',
    'Foundation Models',
    'HealthKit',
    'Live Activity',
    'watchOS',
    'StoreKit 2',
    'NestJS',
    'PostgreSQL',
  ],
  screens: shots('cal-store-', [
    ['01-cover', 'Календуй: уютный кот, который рядом', 'Calenduy: a cozy cat by your side'],
    ['02-chat', 'Календуй: чат с котом', 'Calenduy: chatting with the cat'],
    ['03-visit', 'Календуй: кот в гостях', 'Calenduy: the cat comes to visit'],
    ['04-today', 'Календуй: экран сегодня', 'Calenduy: the Today screen'],
    ['05-sleep', 'Календуй: сон', 'Calenduy: sleep'],
    ['07-room', 'Календуй: комната кота', 'Calenduy: the cat’s room'],
    ['10-watch', 'Календуй на Apple Watch', 'Calenduy on Apple Watch'],
  ]),
  landing: {
    src: asset('cal-landing.jpg'),
    caption: tx(
      'Лендинг: интерактивный кот с нарядами, стикеры, 6 языков',
      'Landing page: an interactive cat with outfits, stickers, 6 languages',
    ),
  },
};
