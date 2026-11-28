import type { Text } from '@/shared/i18n';

type Item = {
  title: Text;
  text: Text;
};
type Member = Item & {
  role: Text;
};

export const approach: Item[] = [
  {
    title: { ru: 'Под вашу задачу', en: 'Built around you' },
    text: {
      ru: 'Сначала разбираемся в аудитории, цели и метрике успеха. Стек и экраны выбираем потом.',
      en: 'First we understand your audience, goal and success metric. The stack and screens come after.',
    },
  },
  {
    title: { ru: 'С характером', en: 'With character' },
    text: {
      ru: 'Делаем продукт запоминающимся: персонаж, живой лендинг, анимации. Примеры — кот Календуя и рельеф Hypso.',
      en: 'We make products memorable: a character, a living landing page, animation. See the Calenduy cat and the Hypso terrain.',
    },
  },
  {
    title: { ru: 'Прозрачно', en: 'Transparent' },
    text: {
      ru: 'Демо каждую неделю, общая доска задач, смета после разбора. Код и доступы остаются у вас.',
      en: 'Weekly demos, a shared task board, an estimate after discovery. The code and access stay with you.',
    },
  },
];

export const team: Member[] = [
  {
    title: { ru: 'Дмитрий', en: 'Dmitrii' },
    role: { ru: 'Основатель, продукт и разработка', en: 'Founder, product & engineering' },
    text: {
      ru: 'Архитектура, мобильные приложения, веб, бэкенд, AI. Лично отвечает за результат.',
      en: 'Architecture, mobile apps, web, backend, AI. Personally accountable for the result.',
    },
  },
  {
    title: { ru: 'Дизайнер', en: 'Designer' },
    role: { ru: 'UX/UI и айдентика', en: 'UX/UI & identity' },
    text: {
      ru: 'Интерфейсы, дизайн-система, иконка, скриншоты для стора и визуал рекламы.',
      en: 'Interfaces, design system, app icon, store screenshots and ad visuals.',
    },
  },
  {
    title: { ru: 'Трафик-менеджер', en: 'Traffic manager' },
    role: { ru: 'Маркетинг и рост', en: 'Marketing & growth' },
    text: {
      ru: 'Реклама, ASO, воронка и аналитика. Готовим запуск заранее, чтобы пользователи пришли сразу после релиза.',
      en: 'Ads, ASO, funnel and analytics. We prepare the launch early so users arrive right after release.',
    },
  },
  {
    title: { ru: 'По задаче', en: 'As needed' },
    role: { ru: 'QA · копирайтер · бэкенд', en: 'QA · copywriter · backend' },
    text: {
      ru: 'Подключаем, когда проекту это нужно, и не раздуваем команду ради часов.',
      en: "We bring them in when the project needs it — we don't pad the team to bill hours.",
    },
  },
];

export const process: Item[] = [
  {
    title: { ru: 'Разбор', en: 'Discovery' },
    text: {
      ru: 'Созвон, цели, аудитория, метрика успеха. На выходе — план и смета.',
      en: 'A call: goals, audience, success metric. You get a plan and an estimate.',
    },
  },
  {
    title: { ru: 'Прототип', en: 'Prototype' },
    text: {
      ru: 'Кликабельный дизайн ключевых экранов до первой строки кода.',
      en: 'Clickable design of the key screens before the first line of code.',
    },
  },
  {
    title: { ru: 'Разработка', en: 'Development' },
    text: {
      ru: 'Короткие итерации, демо каждую неделю, тестовая сборка на вашем телефоне с первых недель.',
      en: 'Short iterations, weekly demos, a test build on your phone from the first weeks.',
    },
  },
  {
    title: { ru: 'Запуск и рост', en: 'Launch & growth' },
    text: {
      ru: 'Стор, лендинг, трафик и аналитика. Дальше улучшаем по данным.',
      en: 'Store, landing page, traffic and analytics. Then we improve based on data.',
    },
  },
];
