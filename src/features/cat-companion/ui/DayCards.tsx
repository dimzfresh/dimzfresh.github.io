import type { CSSProperties } from 'react';
import { useT } from '@/shared/i18n';
import { dayCards } from '../model/content';

type IconStyle = CSSProperties & Record<'--c', string>;

export function DayCards() {
  const t = useT();
  return (
    <div className="cal-cards">
      {dayCards.map((card) => {
        const iconStyle: IconStyle = { '--c': card.color };
        return (
          <div className="cal-card" key={card.title.ru}>
            <i style={iconStyle} aria-hidden="true">
              {card.icon}
            </i>
            <div>
              <b>{t(card.title)}</b>
              <span>{t(card.sub)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
