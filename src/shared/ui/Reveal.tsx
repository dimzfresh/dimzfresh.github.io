import type { ElementType, ComponentPropsWithoutRef, ReactNode } from 'react';
import { useInView } from '@/shared/lib/hooks';
import { cn } from '@/shared/lib/cn';

type Props<T extends ElementType> = {
  as?: T;
  children?: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className' | 'children'>;

export function Reveal<T extends ElementType = 'div'>({ as, className, children, ...rest }: Props<T>) {
  const Tag = (as ?? 'div') as ElementType;
  const [ref, inView] = useInView<HTMLElement>({ once: true, rootMargin: '0px 0px -8% 0px' });
  return (
    <Tag ref={ref} className={cn('reveal', inView && 'in', className)} {...rest}>
      {children}
    </Tag>
  );
}
