import { useMemo, useState } from 'react';
import { productById, useFormatRub, type ProductId } from '@/entities/product';
import { useI18n } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import { useStoreActions } from '../model/cart';
import './Calendar.css';

type Release = { daysFromToday: number; id: ProductId };

const upcoming: readonly Release[] = [
  { daysFromToday: 1, id: 'coat' },
  { daysFromToday: 3, id: 'boot' },
  { daysFromToday: 5, id: 'beanie' },
  { daysFromToday: 8, id: 'hoodie' },
];

export function Calendar() {
  const { setOpenProductId } = useStoreActions();
  const { t, locale } = useI18n();
  const formatRub = useFormatRub();
  const [reminders, setReminders] = useState<ReadonlySet<ProductId>>(new Set());
  const toggleReminder = (id: ProductId) =>
    setReminders((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const releases = useMemo(() => {
    const month = new Intl.DateTimeFormat(locale, { month: 'short' });
    return upcoming.map(({ daysFromToday, id }) => {
      const date = new Date();
      date.setDate(date.getDate() + daysFromToday);
      return {
        product: productById(id),
        day: String(date.getDate()).padStart(2, '0'),
        month: month.format(date).replace('.', '').slice(0, 3).toUpperCase(),
        fullDate: date.toLocaleDateString(locale, { day: 'numeric', month: 'long' }),
      };
    });
  }, [locale]);

  return (
    <section className="calendar" aria-labelledby="cal-title">
      <div className="sec-head">
        <h2 id="cal-title">{t('Календарь релизов', 'Drop calendar')}</h2>
        <span className="muted">{t('Напомним за 10 минут', 'We’ll remind you 10 minutes before')}</span>
      </div>
      <div className="cal">
        {releases.map(({ product, day, month, fullDate }) => {
          const isReminded = reminders.has(product.id);
          return (
            <div className="cal-item" key={product.id}>
              <div className="cal-date" role="img" aria-label={fullDate}>
                <b>{day}</b>
                <span>{month}</span>
              </div>
              <div className="cal-body">
                <button type="button" className="cal-open" onClick={() => setOpenProductId(product.id)}>
                  <small>{product.brand}</small>
                  <b>{t(product.name)}</b>
                  <span className="muted">
                    {formatRub(product.price)} · {t('10:00 МСК', '10:00 MSK')}
                  </span>
                </button>
                <button
                  type="button"
                  className={cn('remind', isReminded && 'on')}
                  aria-pressed={isReminded}
                  onClick={() => toggleReminder(product.id)}
                  aria-label={`${t('Напомнить', 'Remind me')}: ${t(product.name)}, ${fullDate}`}
                >
                  {isReminded ? t('✓ Напомним', '✓ Reminder set') : t('Напомнить', 'Remind me')}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
