import type { ReactNode } from 'react';

export function BrowserFrame({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <>
      <div className="browser" aria-hidden="true">
        <span />
        <span />
        <span />
        {title && <em>{title}</em>}
      </div>
      {children}
    </>
  );
}
