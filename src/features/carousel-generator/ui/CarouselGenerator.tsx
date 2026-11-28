import { useEffect, useEffectEvent, useState, type CSSProperties, type FormEvent } from 'react';
import { type Lang, useI18n } from '@/shared/i18n';
import { loadFonts } from '@/shared/lib/fonts';
import { useReducedMotion } from '@/shared/lib/hooks';
import { presets, type Slide } from '../model/generate';
import { choiceFromText, DEFAULT_CHOICE, resolveTopic, topicText, type TopicChoice } from '../model/topic';
import { useFakeGeneration } from '../model/useFakeGeneration';
import './carousel.css';

loadFonts('plex', 'garamond');

const GENERATION_DELAY_MS = 1100;
const SKELETON_SLIDES = 6;
const CTA_ICONS = '♡ ◯ ↗ ⌑';

type SlideStyle = CSSProperties & Record<'--b' | '--f', string>;

function CoverTitle({ text, accent }: { text: string; accent: string }) {
  const i = text.lastIndexOf(' ');
  if (i < 0) return <em style={{ color: accent }}>{text}</em>;
  return (
    <>
      {text.slice(0, i)} <em style={{ color: accent }}>{text.slice(i + 1)}</em>
    </>
  );
}

function SlideCard({ slide, total, n }: { slide: Slide; total: number; n: number }) {
  const { t } = useI18n();
  const style: SlideStyle = { '--b': slide.bg, '--f': slide.fg };
  const footer = () => {
    if (slide.kind === 'cover') return t('листай →', 'swipe →');
    if (slide.kind === 'cta') return CTA_ICONS;
    return '';
  };
  return (
    <div className="slide" style={style}>
      <small>
        {slide.kind === 'cover' ? '@your_blog · ' : ''}
        {n}/{total}
      </small>
      {slide.kind === 'cover' && (
        <h4>
          <CoverTitle text={slide.title} accent={slide.accent} />
        </h4>
      )}
      {slide.kind === 'tip' && (
        <>
          <b style={{ color: slide.accent }}>0{slide.index}</b>
          <p>{slide.title}</p>
        </>
      )}
      {slide.kind === 'cta' && <h4>{slide.title}</h4>}
      <span className="sw">{footer()}</span>
    </div>
  );
}

export function CarouselGenerator() {
  const { lang, t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const [choice, setChoice] = useState<TopicChoice>(DEFAULT_CHOICE);
  const { slides, isGenerating, generate } = useFakeGeneration(prefersReducedMotion ? 0 : GENERATION_DELAY_MS);
  const topic = topicText(choice, lang);

  const generateFor = (next: TopicChoice, forLang: Lang) =>
    generate(resolveTopic(topicText(next, forLang), forLang), forLang);

  const regenerate = useEffectEvent((forLang: Lang) => generateFor(choice, forLang));
  useEffect(() => regenerate(lang), [lang]);

  const choose = (next: TopicChoice) => {
    setChoice(next);
    generateFor(next, lang);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    generateFor(choice, lang);
  };

  return (
    <div className="showcase sash-demo">
      <div className="sash-top">
        <span className="sash-pill">{t('Эй, Саш!', 'Hey, Sasha!')}</span>
        <span className="sash-badge">{t('Путь героя', 'Hero’s journey')}</span>
        <span className="sash-badge alt">{t('AIDA', 'AIDA')}</span>
      </div>
      <form className="sash-form" onSubmit={submit}>
        <label htmlFor="sash-input">{t('О чём пост?', 'What’s the post about?')}</label>
        <div className="sash-row">
          <input
            id="sash-input"
            value={topic}
            onChange={(e) => setChoice(choiceFromText(e.target.value))}
            autoComplete="off"
          />
          <button className="sash-go" disabled={isGenerating}>
            {isGenerating ? t('Саша думает…', 'Sasha is thinking…') : t('Сделать карусель', 'Make a carousel')}
          </button>
        </div>
        <div className="sash-chips">
          {presets.map((p, index) => (
            <button key={p.topic.ru} type="button" onClick={() => choose({ kind: 'preset', index })}>
              {p.topic[lang]}
            </button>
          ))}
        </div>
      </form>
      <div className="sash-out" aria-live="polite" aria-busy={isGenerating}>
        {slides
          ? slides.map((s, i) => <SlideCard key={`${s.title}-${i}`} slide={s} n={i + 1} total={slides.length} />)
          : Array.from({ length: SKELETON_SLIDES }, (_, i) => <div key={i} className="slide skeleton" />)}
      </div>
      <p className="sash-note">
        {t(
          'Демо на шаблоне, без нейросети. В приложении текст пишет Gemini 2.5 Flash.',
          'Template-based demo, no AI involved. In the app, Gemini 2.5 Flash writes the copy.',
        )}
      </p>
    </div>
  );
}
