import { tx } from '@/shared/i18n';
import { shots } from './shots';
import type { Project } from '../types';

export const seance: Project = {
  id: 'seance',
  theme: 'seance',
  title: tx('SÉANCE', 'SÉANCE'),
  kicker: tx('Магазин одежды', 'Clothing store'),
  icon: { text: 'S' },
  lead: tx(
    'Редкие вещи продаются по записи с таймером, и боты их не скупают. У каждой вещи паспорт и прозрачная цена.',
    'A clothing store where rare pieces go to people, not bots. Timed sign-up drops, a passport for every item and transparent pricing.',
  ),
  results: {
    title: tx('В цифрах', 'By the numbers'),
    items: [
      {
        value: tx('1', '1'),
        label: tx(
          'запись с аккаунта, поэтому боты не скупят тираж',
          'entry per account, so bots can’t buy up the drop',
        ),
      },
      {
        value: tx('24 ч', '24 h'),
        label: tx('есть у победителя, чтобы выкупить вещь', 'for the winner to buy the item'),
      },
      { value: tx('8', '8'), label: tx('товаров в рабочем демо-каталоге', 'products in the working demo catalog') },
      {
        value: tx('2', '2'),
        label: tx('демо: веб-магазин и приложение для iPhone', 'demos: web store and iPhone app'),
      },
    ],
  },
  facts: [
    { label: tx('Зона ответственности', 'Scope'), value: tx('Продукт, UX/UI, веб, iOS', 'Product, UX/UI, web, iOS') },
    {
      label: tx('Платформы', 'Platforms'),
      value: tx('Веб · iPhone · Live Activity', 'Web · iPhone · Live Activity'),
    },
    { label: tx('Статус', 'Status'), value: tx('Концепт · рабочие демо', 'Concept · working demos') },
    { label: tx('Год', 'Year'), value: tx('2026', '2026') },
  ],
  showcase: 'seance',
  highlights: [
    {
      title: tx('Релизы без ботов', 'Bot-free drops'),
      text: tx(
        'Запись на размер, итоги по таймеру и выкуп за 24 часа. Live Activity ведёт отсчёт на экране блокировки.',
        'Enter for your size, results on a timer, 24 hours to check out. A Live Activity runs the countdown on the lock screen.',
      ),
    },
    {
      title: tx('Паспорт вещи', 'Item passport'),
      text: tx(
        'Ткань, фабрика, посадка, уход и срок службы. Задача — меньше возвратов из-за «не то, что ожидали».',
        'Fabric, factory, fit, care and lifespan. Goal: fewer “not what I expected” returns.',
      ),
    },
    {
      title: tx('Витрина без обновления приложения', 'Storefront without an app update'),
      text: tx(
        'Server-driven UI: главную, релизы и подборки меняет контент-команда, без выкладки в стор.',
        'Server-driven UI: the content team updates the home screen, drops and collections without an App Store release.',
      ),
    },
  ],
  stack: ['SwiftUI', 'TCA', 'Server-driven UI', 'Apple Pay', 'Live Activity', 'React', 'TypeScript', 'Vite'],
  screens: shots('seance-store-', [
    ['01', 'SÉANCE: релизы без ботов', 'SÉANCE: bot-free drops'],
    ['02', 'SÉANCE: паспорт вещи', 'SÉANCE: item passport'],
    ['03', 'SÉANCE: подбор размера', 'SÉANCE: size finder'],
    ['04', 'SÉANCE: прозрачная цена', 'SÉANCE: transparent pricing'],
    ['05', 'SÉANCE: журнал и образы', 'SÉANCE: journal and looks'],
    ['06', 'SÉANCE: релиз на экране блокировки', 'SÉANCE: a drop on the lock screen'],
    ['07', 'SÉANCE: избранное и поступления', 'SÉANCE: favorites and new arrivals'],
    ['08', 'SÉANCE: Apple Pay', 'SÉANCE: Apple Pay'],
  ]),
};
