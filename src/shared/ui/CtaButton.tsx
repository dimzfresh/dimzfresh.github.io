import type { ReactNode } from 'react';
import { asset, site } from '@/shared/config';
import { cn } from '@/shared/lib/cn';
import { useT } from '@/shared/i18n';
import './cta.css';

export function CtaButton({
  children,
  note,
  href = site.telegram,
  block,
  className,
}: {
  children?: ReactNode;
  note?: string;
  href?: string;
  block?: boolean;
  className?: string;
}) {
  const t = useT();

  return (
    <a className={cn('cta', block && 'cta-block', className)} href={href} target="_blank" rel="noopener noreferrer">
      <span className="cta-ava">
        <img src={asset('avatar.webp')} alt="" width={30} height={30} />
        <i aria-hidden="true" />
      </span>
      <span className="cta-text">
        <b>{children ?? t('Обсудить проект', 'Discuss a project')}</b>
        <small>{note ?? t('отвечаем в течение дня', 'we reply within a day')}</small>
      </span>
      <span className="cta-arrow" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </a>
  );
}
