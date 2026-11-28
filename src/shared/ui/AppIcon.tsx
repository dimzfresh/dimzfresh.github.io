import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import { icons, tints, type IconName, type Tint } from './icons';
import './app-icon.css';

export type AppIconSpec =
  | { kind: 'image'; src: string }
  | { kind: 'icon'; name: IconName; tint: Tint }
  | { kind: 'text'; text: ReactNode; bg: string; fg?: string };

export function AppIcon({ icon, size = 56, className }: { icon: AppIconSpec; size?: number; className?: string }) {
  // --ic-size — размер по умолчанию; контейнер переопределяет --ic в CSS.
  const style: CSSProperties = { '--ic-size': `${size}px` };
  if (icon.kind === 'image') {
    return <img className={cn('app-ic', className)} src={icon.src} alt="" style={style} draggable={false} />;
  }
  if (icon.kind === 'text') {
    return (
      <span
        className={cn('app-ic glyph', className)}
        style={{ ...style, background: icon.bg, color: icon.fg ?? '#fff', '--ic-font': 0.46 }}
        aria-hidden="true"
      >
        {icon.text}
      </span>
    );
  }
  return (
    <span
      className={cn('app-ic glyph', className)}
      style={{ ...style, background: tints[icon.tint] }}
      aria-hidden="true"
    >
      {icons[icon.name]}
    </span>
  );
}
