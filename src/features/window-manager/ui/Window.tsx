import { memo, useEffectEvent, useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';
import type { Theme } from '@/shared/config';
import { useT } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import { mediaMatches, reducedMotionQuery } from '@/shared/lib/media';
import { useWindowGestures } from '../lib/useWindowGestures';
import { TrafficLightGlyph } from './TrafficLightGlyph';
import type { WindowActions, WinState } from '../model/windows';
import './window.css';

type WindowProps<Id extends string> = {
  win: WinState<Id>;
  title: string;
  theme: Theme;
  isFocused: boolean;
  origin?: DOMRect | null;
  autoFocus?: boolean;
  actions: WindowActions<Id>;
  onClose: (id: Id) => void;
  children: ReactNode;
};

const OPEN_DURATION_MS = 460;

function animateFromOrigin(frame: HTMLElement, origin: DOMRect) {
  const r = frame.getBoundingClientRect();
  const dx = origin.left + origin.width / 2 - (r.left + r.width / 2);
  const dy = origin.top + origin.height / 2 - (r.top + r.height / 2);
  frame.animate(
    [
      { transform: `translate(${dx}px, ${dy}px) scale(${origin.width / r.width})`, opacity: 0.2, borderRadius: '40px' },
      { transform: 'none', opacity: 1, borderRadius: '14px' },
    ],
    { duration: OPEN_DURATION_MS, easing: 'cubic-bezier(.2,.8,.2,1)' },
  );
}

function WindowFrame<Id extends string>({
  win,
  title,
  theme,
  isFocused,
  origin,
  autoFocus,
  actions,
  onClose,
  children,
}: WindowProps<Id>) {
  const t = useT();
  const frameRef = useRef<HTMLElement>(null);
  const { id, rect, isMaximized, status } = win;
  const isMinimized = status === 'minimized';
  const gestures = useWindowGestures(
    frameRef,
    rect,
    (x, y) => actions.move(id, x, y),
    (w, h) => actions.resize(id, w, h),
  );

  const reveal = useEffectEvent(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (autoFocus) frame.focus({ preventScroll: true });
    if (origin && !mediaMatches(reducedMotionQuery)) animateFromOrigin(frame, origin);
  });
  useLayoutEffect(() => {
    if (!isMinimized) reveal();
  }, [isMinimized]);

  const close = () => onClose(id);
  const toggleMax = () => actions.toggleMax(id);
  const onKeyDown = (e: KeyboardEvent) => {
    const isTyping = e.target instanceof Element && e.target.closest('input, textarea');
    if (e.key === 'Escape' && !isTyping) close();
  };

  return (
    <section
      ref={frameRef}
      className={cn('os-win', isFocused && 'focused', isMaximized && 'maximized')}
      data-theme={theme}
      hidden={isMinimized}
      tabIndex={-1}
      style={
        isMaximized ? { zIndex: win.z } : { left: rect.x, top: rect.y, width: rect.w, height: rect.h, zIndex: win.z }
      }
      onPointerDownCapture={() => actions.focus(id)}
      onKeyDown={onKeyDown}
      role="dialog"
      aria-label={title}
    >
      <div className="win-bar" {...(isMaximized ? {} : gestures.drag)} onDoubleClick={toggleMax}>
        <div className="win-lights">
          <button
            type="button"
            className="l-close"
            onClick={close}
            aria-label={t(`Закрыть «${title}»`, `Close ${title}`)}
          >
            <TrafficLightGlyph glyph="close" />
          </button>
          <button
            type="button"
            className="l-min"
            onClick={() => actions.minimize(id)}
            aria-label={t(`Свернуть «${title}»`, `Minimize ${title}`)}
          >
            <TrafficLightGlyph glyph="minimize" />
          </button>
          <button
            type="button"
            className="l-max"
            onClick={toggleMax}
            aria-label={isMaximized ? t('Вернуть размер', 'Restore size') : t('Развернуть', 'Maximize')}
          >
            <TrafficLightGlyph glyph={isMaximized ? 'restore' : 'maximize'} />
          </button>
        </div>
        <span className="win-title">{title}</span>
      </div>
      <div className="win-body">{children}</div>
      {!isMaximized && <div className="win-resize" aria-hidden="true" {...gestures.resize} />}
    </section>
  );
}

export const Window = memo(WindowFrame) as typeof WindowFrame;
