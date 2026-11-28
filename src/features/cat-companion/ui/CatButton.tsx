import type { Ref } from 'react';
import { useT } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import { catSrc } from '../lib/assets';
import type { Mood, Wear } from '../model/content';
import type { PettingHandlers } from '../model/useCatPetting';

type Props = { ref: Ref<HTMLButtonElement>; mood: Mood; wear: Wear; handlers: PettingHandlers };

export function CatButton({ ref, mood, wear, handlers }: Props) {
  const t = useT();
  return (
    <button
      ref={ref}
      type="button"
      className={cn('cat', mood === 'purr' && 'purring')}
      {...handlers}
      aria-label={t(
        'Кот: нажмите — погладить, удерживайте — помурчать, нажмите дважды — подмигнуть',
        'Cat: tap to pet, press and hold to make it purr, double-tap for a wink',
      )}
    >
      <img src={catSrc(mood)} alt={t('Кот Календуя', 'The Calenduy cat')} width={440} height={711} draggable={false} />
      {wear && <img className="wear" src={catSrc(`wear-${wear}`)} alt="" draggable={false} />}
      {mood === 'sleep' && (
        <span className="zzz" aria-hidden="true">
          <i>z</i>
          <i>z</i>
          <i>Z</i>
        </span>
      )}
    </button>
  );
}
