import { type Lang, type Text, tx } from '@/shared/i18n';

export type Slide = {
  kind: 'cover' | 'tip' | 'cta';
  bg: string;
  fg: string;
  accent: string;
  title: string;
  index?: number;
};

type Preset = { topic: Text; tips: Text[] };

export const presets: Preset[] = [
  {
    topic: tx('Почему тебя не лайкают на Dribbble', 'Why nobody likes your Dribbble shots'),
    tips: [
      tx('Ты показываешь экраны без идеи', 'You show screens, not the idea'),
      tx('Нет истории: что было до и после', 'No story: what came before and after'),
      tx('Шот без контекста — только картинка', 'A shot without context is just a picture'),
      tx('Покажи процесс: скетч, прототип, релиз', 'Show the process: sketch → prototype → release'),
    ],
  },
  {
    topic: tx('4 ошибки в первом MVP', '4 mistakes in your first MVP'),
    tips: [
      tx('Строишь всё, вместо одной функции', 'Building everything instead of one feature'),
      tx('Нет метрики успеха до запуска', 'No success metric before launch'),
      tx('Дизайн-система до первых пользователей', 'A design system before any users'),
      tx('Релиз раз в месяц вместо раза в неделю', 'Shipping monthly instead of weekly'),
    ],
  },
  {
    topic: tx('Как я перестал выгорать', 'How I stopped burning out'),
    tips: [
      tx('Убрал уведомления после 19:00', 'Muted notifications after 7 pm'),
      tx('Одна главная задача на день', 'One main task per day'),
      tx('Спорт — в календарь, как встреча', 'Workouts go in the calendar, like meetings'),
      tx('Отпуск каждые 3 месяца вместо раза в год', 'A break every 3 months, not once a year'),
    ],
  },
];

const generic: Text[] = [
  tx('В чём проблема и почему это важно', 'What the problem is and why it matters'),
  tx('Что обычно делают не так', 'What people usually get wrong'),
  tx('Как сделать правильно — по шагам', 'How to do it right, step by step'),
  tx('Пример из практики', 'A real-world example'),
];

const cta = tx('Сохрани, чтобы не потерять', 'Save this for later');

export const findPresetIndex = (topic: string) =>
  presets.findIndex((p) => p.topic.ru === topic || p.topic.en === topic);
const findPreset = (topic: string) => presets[findPresetIndex(topic)];

type TipTheme = [bg: string, fg: string, accent: string];

const tipThemes: [TipTheme, ...TipTheme[]] = [
  ['#FFFFFF', '#222325', '#F2634C'],
  ['#FFBB38', '#222325', '#222325'],
  ['#EBF1F5', '#222325', '#221EE6'],
  ['#B5CE4F', '#222325', '#222325'],
];

export function generateCarousel(topic: string, lang: Lang): Slide[] {
  const tips = findPreset(topic)?.tips ?? generic;
  return [
    { kind: 'cover', bg: '#121213', fg: '#FFFFFF', accent: '#FFBB38', title: topic },
    ...tips.map((t, i): Slide => {
      const [bg, fg, accent] = tipThemes[i % tipThemes.length] ?? tipThemes[0];
      return { kind: 'tip', bg, fg, accent, title: t[lang], index: i + 1 };
    }),
    { kind: 'cta', bg: '#F2634C', fg: '#FFFFFF', accent: '#121213', title: cta[lang] },
  ];
}
