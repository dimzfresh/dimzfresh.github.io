import { useLocale } from '@/shared/i18n';
import { useClock } from '@/shared/lib/hooks';

export function Clock({ time = true, date }: { time?: boolean; date?: Intl.DateTimeFormatOptions }) {
  const now = useClock();
  const locale = useLocale();
  return (
    <>
      {date
        ? now.toLocaleDateString(locale, date)
        : time
          ? now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
          : null}
    </>
  );
}
