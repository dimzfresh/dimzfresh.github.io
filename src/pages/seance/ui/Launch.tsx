import { useState } from 'react';
import { launchProduct, ProductPhoto, SizePicker, useFormatRub } from '@/entities/product';
import { useT, type Translate } from '@/shared/i18n';
import { Countdown } from '@/shared/ui';
import { cn } from '@/shared/lib/cn';
import { useStoreActions } from '../model/cart';
import './Launch.css';

function entryLabel(t: Translate, size: string | null, hasEntered: boolean): string {
  if (hasEntered)
    return t(`Вы в списке · EU ${size} · итоги в 10:00`, `You’re on the list · EU ${size} · results at 10:00`);
  if (size) return t(`Записаться · EU ${size}`, `Enter · EU ${size}`);
  return t('Записаться на релиз', 'Enter the drop');
}

export function Launch() {
  const [size, setSize] = useState<string | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const { showToast } = useStoreActions();
  const t = useT();
  const formatRub = useFormatRub();

  const enter = () => {
    if (hasEntered) return;
    if (!size) {
      showToast(t('Сначала выберите размер', 'Choose a size first'));
      return;
    }
    setHasEntered(true);
    showToast(t('Запись принята. Пришлём уведомление с итогами', 'You’re in. We’ll notify you with the results'));
  };

  return (
    <section className="launch" id="launch" aria-labelledby="launch-title">
      <div className="launch-art">
        <span className="no">{t('Сеанс № 014', 'Drop No. 014')}</span>
        <ProductPhoto product={launchProduct} fit="contain" />
      </div>
      <div className="launch-info">
        <p className="eyebrow">
          <i className="live" aria-hidden="true" />
          {t('Релиз · запись открыта', 'Drop · entries open')}
        </p>
        <p className="brandname">{launchProduct.brand}</p>
        <h1 id="launch-title">{t(launchProduct.name)}</h1>
        <p className="muted">
          {t(launchProduct.colorway)} · {formatRub(launchProduct.price)} · {launchProduct.edition} {t('пар', 'pairs')}
        </p>
        <Countdown>
          {(h, m, s) => (
            <div
              className="countdown"
              role="timer"
              aria-label={t(`До конца записи ${h} ч ${m} мин`, `Entries close in ${h} h ${m} min`)}
            >
              <div aria-hidden="true">
                <b>{h}</b>
                <span>{t('часов', 'hours')}</span>
              </div>
              <div aria-hidden="true">
                <b>{m}</b>
                <span>{t('минут', 'minutes')}</span>
              </div>
              <div aria-hidden="true">
                <b>{s}</b>
                <span>{t('секунд', 'seconds')}</span>
              </div>
            </div>
          )}
        </Countdown>
        <p className="label">{t('Ваш размер, EU', 'Your size, EU')}</p>
        <SizePicker product={launchProduct} value={size} onChange={setSize} disabled={hasEntered} />
        <button type="button" className={cn('btn wide', hasEntered && 'done')} onClick={enter}>
          {entryLabel(t, size, hasEntered)}
        </button>
        <p className="fine">
          {t(
            'Итоги — завтра в 10:00. У победителей есть 24 часа, чтобы выкупить пару. С аккаунта одна запись.',
            'Results tomorrow at 10:00. Winners have 24 hours to buy their pair. One entry per account.',
          )}
        </p>
      </div>
    </section>
  );
}
