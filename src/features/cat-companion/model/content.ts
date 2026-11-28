import { type Text, tx } from '@/shared/i18n';
import { pick } from '../lib/random';

export type Mood = 'base' | 'happy' | 'blink' | 'sleep' | 'purr' | 'wink';
export type Wear = '' | 'scarf' | 'beanie' | 'bow' | 'flower' | 'glasses' | 'crown' | 'night' | 'party';
export type Outfit = { wear: Wear; label: Text; line: Text };
export type DayCard = { icon: string; color: string; title: Text; sub: Text };

export const POSES = ['happy', 'blink', 'sleep', 'purr', 'wink'] as const satisfies readonly Mood[];

export const lines = {
  greeting: tx('Погладь меня — нажми или подержи 🐾', 'Pet me — tap or press and hold 🐾'),
  asleep: tx('Zzz… Тыкни, если что 😴', 'Zzz… Poke me if you need me 😴'),
  woken: tx('А? Я не спал. Я сверял график.', 'Huh? I wasn’t asleep. I was checking the schedule.'),
  purring: tx('Мррр-мррр-мррр… 💜', 'Purrr-purrr-purrr… 💜'),
  purred: tx('Спасибо. Это засчитывается в отдых 💤', 'Thanks. That counts as rest 💤'),
  wink: tx('😉 Это наш секрет.', '😉 Our little secret.'),
  firstPet: tx('Ой! Мне нравится 🥰', 'Oh! I like that 🥰'),
};

const phrases: [Text, ...Text[]] = [
  tx('Попьём воды? Я напомню ещё в обед 💧', 'Water break? I’ll remind you again at lunch 💧'),
  tx('Завтра смена с 8:00. Ляжем пораньше? 🌙', 'Shift starts at 8:00 tomorrow. Early night? 🌙'),
  tx('Ты сегодня молодец. Правда-правда 🐾', 'You did great today. Really, really 🐾'),
  tx('Позвонить маме в 19:00 — я помню ☎️', 'Call Mom at 7 pm — I’ve got it ☎️'),
  tx('Мини-пауза на 2 минуты? ☕', 'Two-minute break? ☕'),
  tx('После ночной смены — сначала сон, дела потом.', 'After a night shift: sleep first, chores later.'),
];

const MILESTONE_EVERY = 10;

export function lineForPet(petsBefore: number): Text {
  const count = petsBefore + 1;
  if (petsBefore === 0) return lines.firstPet;
  if (count % MILESTONE_EVERY === 0) {
    return tx(
      `Уже ${count}! Я самый наглаженный кот на свете.`,
      `${count} already! I’m the most petted cat in the world.`,
    );
  }
  return pick(phrases);
}

export const outfits: Outfit[] = [
  { wear: '', label: tx('Без наряда', 'No outfit'), line: tx('И так хорош 😼', 'Handsome as is 😼') },
  { wear: 'scarf', label: tx('Шарф', 'Scarf'), line: tx('Тепло и уютно 🧣', 'Warm and cozy 🧣') },
  { wear: 'beanie', label: tx('Шапка', 'Beanie'), line: tx('Готов к прогулке 🧶', 'Ready for a walk 🧶') },
  { wear: 'bow', label: tx('Бант', 'Bow'), line: tx('Праздничный вайб 🎀', 'Festive vibes 🎀') },
  { wear: 'flower', label: tx('Цветок', 'Flower'), line: tx('Весна внутри 🌸', 'Spring inside 🌸') },
  { wear: 'glasses', label: tx('Очки', 'Glasses'), line: tx('Читаю твой график 🤓', 'Reading your schedule 🤓') },
  { wear: 'crown', label: tx('Корона', 'Crown'), line: tx('Королевский день 👑', 'A royal day 👑') },
  { wear: 'night', label: tx('Ночной', 'Night'), line: tx('Режим ночной смены 🌙', 'Night-shift mode 🌙') },
  { wear: 'party', label: tx('Праздник', 'Party'), line: tx('Есть повод! 🎉', 'Let’s celebrate! 🎉') },
];

export const dayCards: DayCard[] = [
  {
    icon: '☀',
    color: '#F6C768',
    title: tx('Съёмка · 11:00–16:00', 'Photo shoot · 11:00–16:00'),
    sub: tx('осталось 1 ч 47 мин', '1 h 47 min left'),
  },
  {
    icon: '💧',
    color: '#2FB8A4',
    title: tx('Попить воды · 12:00', 'Drink water · 12:00'),
    sub: tx('кот напомнит ещё в обед', 'the cat will remind you at lunch'),
  },
  {
    icon: '♥',
    color: '#F7B3C9',
    title: tx('Оля и ты свободны завтра', 'You and Olya are both free tomorrow'),
    sub: tx('свои люди · 1', 'close friends · 1'),
  },
];
