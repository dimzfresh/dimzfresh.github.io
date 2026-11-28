import { describe, expect, it } from 'vitest';
import { generateCarousel, presets } from './generate';
import { choiceFromText, topicText } from './topic';

describe('generateCarousel', () => {
  it('builds cover, preset tips and a closing slide', () => {
    const preset = presets[0];
    if (!preset) throw new Error('no presets');
    const slides = generateCarousel(preset.topic.ru, 'ru');
    expect(slides[0]).toMatchObject({ kind: 'cover', title: preset.topic.ru });
    expect(slides.filter((s) => s.kind === 'tip')).toHaveLength(preset.tips.length);
    expect(slides.at(-1)?.kind).toBe('cta');
  });

  it('falls back to generic tips for a custom topic', () => {
    const slides = generateCarousel('Как я учил SwiftUI', 'ru');
    expect(slides[0]?.title).toBe('Как я учил SwiftUI');
    expect(slides.some((s) => s.kind === 'tip')).toBe(true);
  });
});

describe('topic choice', () => {
  it('recognises a preset typed in either language', () => {
    const preset = presets[1];
    if (!preset) throw new Error('no presets');
    expect(choiceFromText(preset.topic.en)).toEqual({ kind: 'preset', index: 1 });
    expect(topicText({ kind: 'preset', index: 1 }, 'ru')).toBe(preset.topic.ru);
  });

  it('keeps custom text as is', () => {
    expect(choiceFromText('своё')).toEqual({ kind: 'custom', text: 'своё' });
  });
});
