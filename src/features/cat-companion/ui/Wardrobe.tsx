import { useT } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import { outfits, type Outfit, type Wear } from '../model/content';

type Props = { wear: Wear; onDress: (outfit: Outfit) => void };

export function Wardrobe({ wear, onDress }: Props) {
  const t = useT();
  return (
    <div className="wardrobe" role="group" aria-label={t('Наряды кота', 'Cat outfits')}>
      {outfits.map((outfit) => {
        const isOn = wear === outfit.wear;
        return (
          <button
            key={outfit.wear || 'none'}
            type="button"
            className={cn(isOn && 'on')}
            aria-pressed={isOn}
            onClick={() => onDress(outfit)}
          >
            {t(outfit.label)}
          </button>
        );
      })}
    </div>
  );
}
