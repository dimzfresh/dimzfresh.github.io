import { same, type Text } from '@/shared/i18n';
import type { IconName, Tint } from '@/shared/ui';

export type Service = {
  id: string;
  title: Text;
  text: Text;
  tags: Text[];
  cta: Text;
  icon: IconName;
  tint: Tint;
};

/** Главная услуга — большая карточка сверху витрины. */
export const featuredService: Service = {
  id: 'turnkey',
  icon: 'turnkey',
  tint: 'orange',
  title: { ru: 'Продукт под ключ', en: 'Turnkey product' },
  text: {
    ru: 'От идеи до релиза и роста: исследование, прототип, мобильное и веб-приложение, бэкенд, запуск в сторах, аналитика и подписки. Веду проект сам от начала до конца и отвечаю за результат.',
    en: 'From idea to release and growth: research, prototype, mobile and web app, backend, store launch, analytics and subscriptions. I run the project end to end and own the result.',
  },
  tags: [
    same('MVP'),
    same('iOS · Android'),
    { ru: 'Веб', en: 'Web' },
    { ru: 'Бэкенд', en: 'Backend' },
    { ru: 'Запуск', en: 'Launch' },
  ],
  cta: { ru: 'Обсудить проект', en: 'Discuss a project' },
};

export const otherServices: Service[] = [
  {
    id: 'audit',
    icon: 'audit',
    tint: 'blue',
    title: { ru: 'Продуктовый аудит', en: 'Product audit' },
    text: {
      ru: 'Разбираю воронку, онбординг, удержание и монетизацию. На выходе — список гипотез с приоритетами и метриками.',
      en: 'I dig into your funnel, onboarding, retention and monetization. You get a prioritized list of hypotheses with metrics.',
    },
    tags: [
      { ru: 'Воронка', en: 'Funnel' },
      { ru: 'Удержание', en: 'Retention' },
      { ru: 'Монетизация', en: 'Monetization' },
    ],
    cta: { ru: 'Заказать аудит', en: 'Book an audit' },
  },
  {
    id: 'advisor',
    icon: 'advisor',
    tint: 'violet',
    title: { ru: 'Технический консалтинг', en: 'Technical consulting' },
    text: {
      ru: 'CTO на время или советник: архитектура, выбор стека, оценка подрядчиков, сборка команды и процессов.',
      en: 'Interim CTO or advisor: architecture, stack choice, vendor assessment, building the team and processes.',
    },
    tags: [
      { ru: 'Стратегия', en: 'Strategy' },
      { ru: 'Архитектура', en: 'Architecture' },
      { ru: 'Найм', en: 'Hiring' },
    ],
    cta: { ru: 'Записаться на консультацию', en: 'Book a consultation' },
  },
  {
    id: 'ai',
    icon: 'ai',
    tint: 'teal',
    title: { ru: 'AI в продукте', en: 'AI in your product' },
    text: {
      ru: 'LLM-функции, голос, AI на устройстве, оценка качества ответов и контроль затрат на токены.',
      en: 'LLM features, voice, on-device AI, answer-quality evaluation and token cost control.',
    },
    tags: [same('LLM'), same('On-device'), { ru: 'Оценка качества', en: 'Quality evals' }],
    cta: { ru: 'Обсудить AI-задачу', en: 'Discuss an AI feature' },
  },
  {
    id: 'code-audit',
    icon: 'codeAudit',
    tint: 'graphite',
    title: { ru: 'Аудит кода и архитектуры', en: 'Code & architecture audit' },
    text: {
      ru: 'Ревью мобильного и веб-кода, производительность, безопасность, технический долг и план рефакторинга.',
      en: 'Review of mobile and web code, performance, security, tech debt and a refactoring plan.',
    },
    tags: [
      { ru: 'Ревью', en: 'Review' },
      { ru: 'Производительность', en: 'Performance' },
      { ru: 'Техдолг', en: 'Tech debt' },
    ],
    cta: { ru: 'Заказать аудит кода', en: 'Book a code audit' },
  },
  {
    id: 'mobile',
    icon: 'mobile',
    tint: 'coral',
    title: { ru: 'Мобильная разработка', en: 'Mobile development' },
    text: {
      ru: 'iOS, Android и кроссплатформа: SwiftUI, Kotlin, Compose, KMP, React Native. Виджеты, часы, Live Activity.',
      en: 'iOS, Android and cross-platform: SwiftUI, Kotlin, Compose, KMP, React Native. Widgets, Apple Watch, Live Activities.',
    },
    tags: [same('iOS'), same('Android'), same('React Native')],
    cta: { ru: 'Обсудить приложение', en: 'Discuss an app' },
  },
  {
    id: 'web',
    icon: 'web',
    tint: 'blue',
    title: { ru: 'Веб и бэкенд', en: 'Web & backend' },
    text: {
      ru: 'React и Next.js, NestJS и PostgreSQL, Supabase. Админки, личные кабинеты, API и интеграции.',
      en: 'React and Next.js, NestJS and PostgreSQL, Supabase. Admin panels, customer portals, APIs and integrations.',
    },
    tags: [same('React'), same('Next.js'), same('NestJS')],
    cta: { ru: 'Обсудить веб-проект', en: 'Discuss a web project' },
  },
  {
    id: 'integrations',
    icon: 'integrations',
    tint: 'amber',
    title: { ru: 'Интеграции с 1С и учётными системами', en: '1C & accounting system integrations' },
    text: {
      ru: 'Обмен данными с 1С, ERP и CRM: каталог, остатки, заказы, оплаты и онлайн-кассы. Мобильные и веб-клиенты к учётным системам.',
      en: 'Data exchange with 1C, ERP and CRM: catalog, stock, orders, payments and online cash registers. Mobile and web clients for accounting systems.',
    },
    tags: [{ ru: '1С', en: '1C' }, same('ERP / CRM'), { ru: 'Склад', en: 'Warehouse' }, { ru: 'Кассы', en: 'POS' }],
    cta: { ru: 'Обсудить интеграцию', en: 'Discuss an integration' },
  },
  {
    id: 'design',
    icon: 'design',
    tint: 'coral',
    title: { ru: 'UX/UI и прототип', en: 'UX/UI & prototype' },
    text: {
      ru: 'Пользовательские сценарии, дизайн-система и кликабельный прототип до первой строки кода.',
      en: 'User flows, a design system and a clickable prototype before the first line of code.',
    },
    tags: [same('Figma'), { ru: 'Дизайн-система', en: 'Design system' }],
    cta: { ru: 'Обсудить дизайн', en: 'Talk about design' },
  },
  {
    id: 'growth',
    icon: 'growth',
    tint: 'green',
    title: { ru: 'Запуск и рост', en: 'Launch & growth' },
    text: {
      ru: 'ASO, скриншоты для стора, лендинг, трафик и продуктовая аналитика с первого дня.',
      en: 'ASO, store screenshots, landing page, traffic and product analytics from day one.',
    },
    tags: [same('ASO'), { ru: 'Трафик', en: 'Traffic' }, { ru: 'Аналитика', en: 'Analytics' }],
    cta: { ru: 'Обсудить запуск', en: 'Discuss a launch' },
  },
];
