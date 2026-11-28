import type { Text } from '@/shared/i18n';

export type StackBlock = {
  id: 'mobile' | 'ai' | 'web' | 'back' | 'ci' | 'prod';
  kicker: Text;
  title: Text;
  groups: { label?: Text; items: (string | Text)[] }[];
};

export const stack: StackBlock[] = [
  {
    id: 'mobile',
    kicker: { ru: 'Мобильные', en: 'Mobile' },
    title: { ru: 'Мобильная разработка — основная специализация', en: 'Mobile development — our core specialty' },
    groups: [
      {
        label: { ru: 'iOS', en: 'iOS' },
        items: [
          'Swift 6',
          'SwiftUI',
          'UIKit',
          'TCA',
          'Combine',
          'async/await',
          'Tuist',
          'SPM',
          'WidgetKit',
          'Live Activity',
          'watchOS',
          'StoreKit 2',
          'HealthKit',
          'MapKit',
        ],
      },
      {
        label: { ru: 'Android', en: 'Android' },
        items: ['Kotlin', 'Jetpack Compose', 'Kotlin Multiplatform', 'Coroutines', 'Ktor'],
      },
      { label: { ru: 'Кроссплатформа', en: 'Cross-platform' }, items: ['React Native', 'KMP', 'Capacitor'] },
    ],
  },
  {
    id: 'ai',
    kicker: { ru: 'AI', en: 'AI' },
    title: { ru: 'AI в продукте и в разработке', en: 'AI in the product and in development' },
    groups: [
      {
        items: [
          'Claude API',
          'Apple Foundation Models',
          'Gemini',
          'OpenAI Whisper',
          'OpenRouter',
          { ru: 'оценка LLM', en: 'LLM evals' },
          'Claude Code',
          { ru: 'агенты и MCP', en: 'agents & MCP' },
          { ru: 'AI-ревью в CI', en: 'AI review in CI' },
        ],
      },
    ],
  },
  {
    id: 'web',
    kicker: { ru: 'Веб', en: 'Web' },
    title: { ru: 'Веб-приложения', en: 'Web apps' },
    groups: [{ items: ['React 19', 'Next.js', 'TypeScript', 'Vite', 'Zustand', 'Tailwind'] }],
  },
  {
    id: 'back',
    kicker: { ru: 'Бэкенд', en: 'Backend' },
    title: { ru: 'API, данные, интеграции', en: 'APIs, data, integrations' },
    groups: [
      {
        items: [
          'NestJS',
          'Node.js',
          'PostgreSQL',
          'Supabase',
          'Socket.IO',
          'GraphQL',
          'Docker',
          { ru: '1С', en: '1C' },
        ],
      },
    ],
  },
  {
    id: 'ci',
    kicker: { ru: 'Выкладка', en: 'Delivery' },
    title: { ru: 'CI/CD и качество', en: 'CI/CD & quality' },
    groups: [{ items: ['GitHub Actions', 'fastlane', 'Danger', 'SonarQube', 'Swift Testing', 'TestFlight'] }],
  },
  {
    id: 'prod',
    kicker: { ru: 'Продукт', en: 'Product' },
    title: { ru: 'Рост и монетизация', en: 'Growth & monetization' },
    groups: [
      {
        items: [
          'RevenueCat',
          'Mixpanel',
          'Firebase',
          'Sentry',
          'OneSignal',
          { ru: 'A/B-гипотезы', en: 'A/B tests' },
          'ASO',
        ],
      },
    ],
  },
];

export const itemKey = (i: string | Text) => (typeof i === 'string' ? i : i.ru);
