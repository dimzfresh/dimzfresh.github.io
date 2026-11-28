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
    'Прогноз для конкретной высоты горы, а не для долины. Приложение показывает, когда выходить и к какому времени спуститься, и работает там, где пропадает сеть.',
    'A mountain forecast for your exact altitude, not the valley below. The app tells you when to head out and when to be back down — and keeps working where the signal drops.',
  ),
  results: {
    title: tx('В цифрах', 'By the numbers'),
    items: [
      {
        value: tx('3', '3'),
        label: tx(
          'высоты с отдельным прогнозом: подножие, середина и вершина',
          'elevations with their own forecast: base, mid and summit',
        ),
      },
      {
        value: tx('0–10', '0–10'),
        label: tx('оценка каждого часа: стоит ли идти в горы', 'score for every hour: is it worth heading up'),
      },
      {
        value: tx('100%', '100%'),
        label: tx('экранов открываются без интернета', 'of screens open without internet'),
      },
      {
        value: tx('9 216', '9,216'),
        label: tx(
          'точек реального рельефа в 3D-модели горы на лендинге',
          'real elevation points in the 3D mountain on the landing page',
        ),
      },
    ],
  },
  facts: [
    {
      label: tx('Зона ответственности', 'Scope'),
      value: tx('Продукт, UX/UI, iOS, API, лендинг', 'Product, UX/UI, iOS, API, landing page'),
    },
    { label: tx('Платформы', 'Platforms'), value: tx('iPhone · виджеты · веб', 'iPhone · widgets · web') },
    { label: tx('Статус', 'Status'), value: tx('Закрытая бета · 5 языков', 'Private beta · 5 languages') },
    { label: tx('Год', 'Year'), value: tx('2026', '2026') },
  ],
  showcase: 'terrain',
  highlights: [
    {
      title: tx('Офлайн-первый', 'Offline-first'),
      text: tx(
        'Экраны берут данные из локальной базы, приложение синхронизирует её в фоне. Без связи — оценка по статистике и пометка «обновлено 3 ч назад» вместо ошибки.',
        'Screens read from the local database and the app syncs it in the background. No signal? You get a statistical estimate and an “updated 3 h ago” label instead of an error.',
      ),
    },
    {
      title: tx('Оценка часа 0–10', 'Hourly score 0–10'),
      text: tx(
        'Ветер, порывы, осадки и видимость сведены в одно число для трёх высот горы и раскладываются на причины.',
        'Wind, gusts, precipitation and visibility rolled into one number for three elevations — and broken down into reasons.',
      ),
    },
    {
      title: tx('Маршрут по курорту', 'Resort routes'),
      text: tx(
        '3D-карта, трассы и подъёмники: «подъёмник → трасса → выход» со временем и сложностью.',
        '3D map, runs and lifts: “lift → run → exit” with timing and difficulty.',
      ),
    },
  ],
  stack: [
    'SwiftUI',
    'TCA',
    'SQLiteData',
    'MapKit 3D',
    'WidgetKit',
    'Live Activity',
    'Liquid Glass',
    'Swift Testing',
    'NestJS',
    'PostgreSQL',
  ],
  screens: shots('hypso-store-', [
    ['01-today', 'Hypso: погодное окно на вашей высоте', 'Hypso: the weather window at your altitude'],
    ['02-day', 'Hypso: день по часам', 'Hypso: the day hour by hour'],
    ['03-route', 'Hypso: маршрут по трассам', 'Hypso: a route across the runs'],
    ['04-probe', 'Hypso: точка на склоне', 'Hypso: a point on the slope'],
  ]),
  landing: {
    src: asset('hypso-landing.jpg'),
    caption: tx('Лендинг: живой 3D-рельеф горы, 5 языков', 'Landing page: live 3D mountain terrain, 5 languages'),
  },
};
