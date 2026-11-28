import type { Lang } from '@/shared/i18n';
import { findPresetIndex, presets } from './generate';

export type TopicChoice = { kind: 'preset'; index: number } | { kind: 'custom'; text: string };

export const DEFAULT_CHOICE: TopicChoice = { kind: 'preset', index: 0 };

export function topicText(choice: TopicChoice, lang: Lang): string {
  if (choice.kind === 'custom') return choice.text;
  return presets[choice.index]?.topic[lang] ?? '';
}

export function choiceFromText(text: string): TopicChoice {
  const index = findPresetIndex(text);
  return index >= 0 ? { kind: 'preset', index } : { kind: 'custom', text };
}

export const resolveTopic = (text: string, lang: Lang) => text.trim() || topicText(DEFAULT_CHOICE, lang);
