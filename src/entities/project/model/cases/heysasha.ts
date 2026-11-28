import { asset } from '@/shared/config';
import { tx } from '@/shared/i18n';
import type { Project } from '../types';

export const heySasha: Project = {
  id: 'heysasha',
  theme: 'sash',
  title: tx('HeySasha', 'HeySasha'),
  kicker: tx('AI-дизайнер каруселей', 'AI carousel designer'),
  icon: { src: asset('sash-icon.png') },
  lead: tx(
    'Идею карусели для Instagram можно наговорить или набрать — AI-агент напишет пост в стиле вашего блога, подберёт фото и видео и соберёт карусель в выбранном шаблоне.',
    'A personal AI designer for Instagram carousels. Speak or type your idea — the AI agent writes a post in your blog’s voice, picks photos and video, and builds the carousel in the template you choose.',
  ),
  results: {
    title: tx('В цифрах', 'By the numbers'),
    items: [
      {
        value: tx('1', '1'),
        label: tx(
          'голосового сообщения хватит, чтобы получить готовую карусель',
          'voice message is enough to get a finished carousel',
        ),
      },
      {
        value: tx('4:5', '4:5'),
        label: tx('формат слайдов, как в ленте Instagram', 'slide format, same as the Instagram feed'),
      },
      {
        value: tx('5', '5'),
        label: tx('секунд видео можно поставить прямо на слайд', 'seconds of video can go right on a slide'),
      },
      {
        value: tx('2', '2'),
        label: tx('платформы: приложение для iPhone и веб-редактор', 'platforms: iPhone app and web editor'),
      },
    ],
  },
  facts: [
    {
      label: tx('Зона ответственности', 'Scope'),
      value: tx(
        'iOS-архитектура, монетизация, аналитика, релизы',
        'iOS architecture, monetization, analytics, releases',
      ),
    },
    { label: tx('Платформы', 'Platforms'), value: tx('iPhone · веб-редактор', 'iPhone · web editor') },
    { label: tx('Статус', 'Status'), value: tx('App Store · подписка', 'App Store · subscription') },
    { label: tx('Год', 'Year'), value: tx('2026', '2026') },
  ],
  showcase: 'carousel',
  highlights: [
    {
      title: tx('AI в стиле блога', 'AI in your blog’s voice'),
      text: tx(
        'Сканирует Instagram-профиль и пишет тексты с учётом контекста автора. Определяет, что на слайде, и сам предлагает фото и видео из архивов и интернета. Голос распознаёт Whisper, текст пишет Gemini.',
        'It scans the Instagram profile and writes in the author’s context. It detects what’s on each slide and suggests photos and video from archives and the web. Whisper handles voice, Gemini writes the copy.',
      ),
    },
    {
      title: tx('Видео и редактор', 'Video and editor'),
      text: tx(
        'Видео прямо на слайдах с обрезкой до 5 секунд, шаблоны в один тап, настройки генерации. React-редактор встроен в нативное приложение через мост WebKit, карусели синхронизируются в облаке.',
        'Video right on the slides, trimmed to 5 seconds; one-tap templates; generation settings. A React editor lives inside the native app via a WebKit bridge, and carousels sync to the cloud.',
      ),
    },
    {
      title: tx('Архитектура и рост', 'Architecture and growth'),
      text: tx(
        'Нативный SwiftUI: TCA, Tuist, модули на SPM. Подписки RevenueCat, сегментация пушей OneSignal, событийная аналитика Mixpanel под гипотезы, Sentry и конвейер TestFlight.',
        'Native SwiftUI: TCA, Tuist, SPM modules. RevenueCat subscriptions, OneSignal push segmentation, Mixpanel event analytics for testing hypotheses, Sentry and a TestFlight pipeline.',
      ),
    },
  ],
  stack: [
    'SwiftUI',
    'TCA',
    'Tuist',
    'SwiftData',
    'WebKit bridge',
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Tiptap',
    'Supabase',
    'Gemini',
    'Whisper',
    'RevenueCat',
    'OneSignal',
    'Mixpanel',
    'Sentry',
  ],
  screens: Array.from({ length: 6 }, (_, i) => ({
    src: asset(`sash-store-0${i + 1}.jpg`),
    alt: tx(`HeySasha: экран App Store ${i + 1}`, `HeySasha: App Store screen ${i + 1}`),
  })),
  landing: {
    src: asset('sash-landing.jpg'),
    caption: tx(
      'Лендинг heysash.ai: подписка Premium, загрузка в один тап',
      'heysash.ai landing page: Premium subscription, one-tap download',
    ),
  },
};
