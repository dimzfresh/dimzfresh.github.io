import { useRef, useState } from 'react';
import { useI18n } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import { loadFonts } from '@/shared/lib/fonts';
import { useInView, useReducedMotion } from '@/shared/lib/hooks';
import { catAnchor, type Point } from '../lib/geometry';
import { replayAnimation } from '../lib/replayAnimation';
import { lineForPet, lines, type Outfit, type Wear } from '../model/content';
import { useCatMood } from '../model/useCatMood';
import { useCatPetting } from '../model/useCatPetting';
import { useDoubleTap } from '../model/useDoubleTap';
import { type ParticleMix, useParticles } from '../model/useParticles';
import { usePetCounter } from '../model/usePetCounter';
import { usePreloadCatImages } from '../model/usePreloadCatImages';
import { usePurring } from '../model/usePurring';
import { CatButton } from './CatButton';
import { DayCards } from './DayCards';
import { Particles } from './Particles';
import { Wardrobe } from './Wardrobe';
import './cat.css';

loadFonts('nunito');

const PET_MIX: ParticleMix = ['heart', 'heart', 'spark'];
const WINK_MIX: ParticleMix = ['star', 'spark'];
const DRESS_MIX: ParticleMix = ['spark', 'star'];
const HEART_MIX: ParticleMix = ['heart'];
const PET_PARTICLES = 4;
const WINK_PARTICLES = 6;
const DRESS_PARTICLES = 5;
const HEART_RISE_PX = 20;
const DRESS_BURST_HEIGHT = 0.2;

export function CatCompanion() {
  const { t, plural } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const [stageRef, isInView] = useInView<HTMLDivElement>({ once: true });
  const catRef = useRef<HTMLButtonElement>(null);
  const [wear, setWear] = useState<Wear>('scarf');
  const { mood, setMood, line, lineKey, say, keepAwake, settleLater } = useCatMood(prefersReducedMotion);
  const { particles, burst } = useParticles(prefersReducedMotion);
  const [pets, addPet] = usePetCounter();
  const detectDoubleTap = useDoubleTap();

  usePreloadCatImages(isInView);

  const squish = () => {
    if (catRef.current && !prefersReducedMotion) replayAnimation(catRef.current, 'boing');
  };

  const handleTap = (at: Point) => {
    keepAwake();
    if (mood === 'sleep') {
      setMood('base');
      say(lines.woken);
      return;
    }
    const isDoubleTap = detectDoubleTap();
    squish();
    if (isDoubleTap) {
      burst(at, WINK_MIX, WINK_PARTICLES);
      setMood('wink');
      say(lines.wink);
    } else {
      burst(at, PET_MIX, PET_PARTICLES);
      setMood('happy');
      addPet();
      say(lineForPet(pets));
    }
    settleLater();
  };

  const petting = useCatPetting({
    stageRef,
    catRef,
    onTap: handleTap,
    onHoldStart: () => {
      setMood('purr');
      say(lines.purring);
    },
    onHoldEnd: () => {
      setMood('base');
      addPet();
      say(lines.purred);
      keepAwake();
    },
  });

  usePurring(petting.holdPoint, (at) => burst({ x: at.x, y: at.y - HEART_RISE_PX }, HEART_MIX, 1));

  const dress = (outfit: Outfit) => {
    setWear(outfit.wear);
    say(outfit.line);
    keepAwake();
    squish();
    const at = catAnchor(catRef, stageRef, DRESS_BURST_HEIGHT);
    if (at) burst(at, DRESS_MIX, DRESS_PARTICLES);
  };

  const times = plural(pets, ['раз', 'раза', 'раз'], ['time', 'times']);

  return (
    <div ref={stageRef} className={cn('showcase cat-stage', isInView && 'in')}>
      <div key={lineKey} className={cn('cat-bubble', lineKey > 0 && 'pop')} aria-live="polite">
        {t(line)}
      </div>
      <CatButton ref={catRef} mood={mood} wear={wear} handlers={petting.handlers} />
      <Particles particles={particles} />
      <p className="cat-count">
        {t(`Погладили ${pets} ${times} · удерживайте — помурчит`, `Petted ${pets} ${times} · hold to hear a purr`)}
      </p>
      <Wardrobe wear={wear} onDress={dress} />
      <DayCards />
    </div>
  );
}
