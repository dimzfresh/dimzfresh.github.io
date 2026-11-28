import { setLang, useLang } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import './lang-switch.css';

export function LangSwitch({ className }: { className?: string }) {
  const lang = useLang();
  return (
    <div className={cn('lang-switch', className)} data-lang={lang} role="group" aria-label="Язык / Language">
      <span className="lang-thumb" aria-hidden="true" />
      {(['ru', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          className={cn(lang === l && 'on')}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
