import { useRef, type ReactNode } from 'react';
import { useT } from '@/shared/i18n';

export function Strip({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const t = useT();
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  const scrollBy = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' });
  };

  return (
    <div className="strip-wrap">
      <div className="strip-ctrl">
        <button type="button" onClick={() => scrollBy(-1)} aria-label={t('Назад', 'Back')}>
          ←
        </button>
        <button type="button" onClick={() => scrollBy(1)} aria-label={t('Вперёд', 'Forward')}>
          →
        </button>
      </div>
      <div
        ref={ref}
        className="strip"
        tabIndex={0}
        aria-label={label}
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse' || !ref.current) return;
          drag.current = { down: true, x: e.clientX, left: ref.current.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          const el = ref.current;
          if (!d.down || !el) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 4) {
            d.moved = true;
            el.classList.add('drag');
          }
          el.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => {
          drag.current.down = false;
          ref.current?.classList.remove('drag');
        }}
        onPointerLeave={() => {
          drag.current.down = false;
          ref.current?.classList.remove('drag');
        }}
        onClickCapture={(e) => {
          if (drag.current.moved) e.preventDefault();
        }}
      >
        {children}
      </div>
    </div>
  );
}
