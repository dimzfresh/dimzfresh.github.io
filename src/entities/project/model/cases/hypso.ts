import { asset } from '@/shared/config';
import { tx } from '@/shared/i18n';
import { shots } from './shots';
import type { Project } from '../types';

export const hypso: Project = {
  id: 'hypso',
  theme: 'hypso',
  title: tx('Hypso', 'Hypso'),
  kicker: tx('Горная погода', 'Mountain weather'),
  icon: { src: asset('hypso-icon.png') },
  lead: tx(
    'Прогноз для конкретной высоты горы, а не для долины. Приложение показывает, когда открывается погодное окно и к какому времени спуститься, ведёт по трассам и работает там, где пропадает сеть. Вышло в App Store в декабре 2026.',
    'A mountain forecast for your exact altitude, not the valley below. The app shows when the weather window opens and when to be back down, routes you across the runs and keeps working where the signal drops. Out on the App Store since December 2026.',
  ),
  results: {
    title: tx('В цифрах', 'By the numbers'),
    items: [
      {
        value: tx('18 568', '18,568'),
        label: tx('курортов и вершин в каталоге прогноза', 'resorts and peaks in the forecast catalog'),
      },
      {
        value: tx('3', '3'),
        label: tx(
          'высоты с отдельным прогнозом: подножие, середина и вершина',
          'elevations with their own forecast: base, mid and summit',
        ),
      },
      {
        value: tx('8', '8'),
        label: tx('языков в приложении и на сайте', 'languages in the app and on the site'),
      },
      {
        value: tx('1 200+', '1,200+'),
        label: tx('автотестов в приложении и API', 'automated tests across the app and the API'),
      },
    ],
  },
  facts: [
    {
      label: tx('Зона ответственности', 'Scope'),
      value: tx('Продукт, UX/UI, iOS, API, сайт', 'Product, UX/UI, iOS, API, website'),
    },
    {
      label: tx('Платформы', 'Platforms'),
      value: tx('iPhone · виджеты · Live Activity · веб', 'iPhone · widgets · Live Activity · web'),
    },
    { label: tx('Статус', 'Status'), value: tx('В App Store · версия 1.0.1', 'On the App Store · version 1.0.1') },
    { label: tx('Год', 'Year'), value: tx('2026', '2026') },
  ],
  showcase: 'terrain',
  highlights: [
    {
      title: tx('Погодное окно по высотам', 'Weather window by altitude'),
      text: tx(
        'Каждый час получает оценку 0–10 для подножия, середины и вершины. Видно, когда окно откроется, что его закроет — порывы, гроза, дождь по снегу — и когда пора вниз.',
        'Every hour gets a 0–10 score for the base, mid-mountain and summit. You see when the window opens, what will close it — gusts, a thunderstorm, rain on snow — and when to head down.',
      ),
    },
    {
      title: tx('Рельеф и маршрут', 'Terrain and routes'),
      text: tx(
        'Карта показывает снег, облако и ветер прямо на склонах. Маршрут по трассам и подъёмникам строится от любой точки, с погодой на каждом участке. Карты 250 курортов работают без сети.',
        'The map shows snow, cloud and wind right on the slopes. Routes across runs and lifts start from any point, with the weather on every leg. Maps of 250 resorts work offline.',
      ),
    },
    {
      title: tx('Что сейчас на горе', 'What’s happening on the mountain'),
      text: tx(
        'Отметки людей на склоне: стоит подъёмник, очередь, туман. Во время записи катания приходят предупреждения о грозе и порывах, а окно отсчитывается в Live Activity.',
        'Reports from people on the slope: a stopped lift, a queue, fog. While you record a day out, alerts warn about storms and gusts, and the window counts down in a Live Activity.',
      ),
    },
  ],
  stack: [
    'SwiftUI',
    'TCA',
    'SQLiteData',
    'MapLibre',
    'SceneKit',
    'WidgetKit',
    'ActivityKit',
    'App Intents',
    'Swift Testing',
    'NestJS',
    'PostgreSQL',
    'Astro',
  ],
  screens: shots('hypso-store-', [
    ['01-recording', 'Hypso: погода и путь на рельефе', 'Hypso: weather and your track on the terrain'],
    ['02-map-clouds', 'Hypso: облако на склонах', 'Hypso: cloud on the slopes'],
    ['03-route', 'Hypso: маршрут по трассам', 'Hypso: a route across the runs'],
    ['05-section', 'Hypso: подъёмники и туман на склоне', 'Hypso: lifts and fog on the slope'],
  ]),
};
