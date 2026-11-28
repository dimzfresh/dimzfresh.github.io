import { useRef, useState } from 'react';
import {
  defaultSize,
  launchProduct,
  Passport,
  ProductPhoto,
  products,
  SizePicker,
  useFormatRub,
  type Product,
} from '@/entities/product';
import { useT, type Translate } from '@/shared/i18n';
import { useToast } from '@/shared/lib/hooks';
import { cn } from '@/shared/lib/cn';
import { BrowserFrame, Countdown } from '@/shared/ui';
import { flyDotStyle, useFlyToCart } from '../lib/useFlyToCart';
import './prototype.css';

const TOAST_MS = 4500;

const feedItems = products.filter((product) => product.sale === 'stock').slice(0, 4);

function buyLabel(t: Translate, product: Product | null, hasEntered: boolean): string {
  if (product?.sale !== 'drop') return t('В корзину', 'Add to bag');
  if (hasEntered) return t('✓ Вы в списке', '✓ You’re on the list');
  return t('Записаться', 'Enter the drop');
}

function CartButton({ count }: { count: number }) {
  const t = useT();
  return (
    <button type="button" className="v-cart" aria-label={t(`Корзина, товаров: ${count}`, `Bag, items: ${count}`)}>
      BAG<b className={cn(count > 0 && 'on')}>{count}</b>
    </button>
  );
}

function Phone() {
  const [detail, setDetail] = useState<Product | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);
  const toast = useToast(TOAST_MS);
  const t = useT();
  const formatRub = useFormatRub();
  const phoneRef = useRef<HTMLDivElement>(null);
  const detailScreenRef = useRef<HTMLDivElement>(null);
  const { fly, flyToCart } = useFlyToCart(phoneRef);

  const open = (product: Product) => {
    setDetail(product);
    setSize(defaultSize(product));
    setHasEntered(false);
  };

  const buy = (button: HTMLElement) => {
    if (!detail) return;
    if (!size) {
      toast.show(t('Выберите размер', 'Choose a size'));
      return;
    }
    if (detail.sale === 'drop') {
      setHasEntered(true);
      toast.show(`${t('Запись на', 'Signed up for')} ${t(detail.name)}, EU ${size}`);
      return;
    }
    const cartButton = detailScreenRef.current?.querySelector('.v-cart');
    flyToCart(button, cartButton, () => {
      setCartCount((n) => n + 1);
      toast.show(`${t(detail.name)} · ${size} — ${t('в корзине', 'added to bag')}`);
    });
  };

  return (
    <div
      className="v-phone"
      ref={phoneRef}
      aria-label={t('Интерактивный прототип приложения SÉANCE', 'Interactive SÉANCE app prototype')}
    >
      <div className="v-notch" />
      <div className="v-screen">
        <div className={cn('vs', detail && 'off-left')} aria-hidden={!!detail}>
          <div className="v-top">
            <div className="v-brand">SÉANCE</div>
            <CartButton count={cartCount} />
          </div>
          <button type="button" className="v-drop" onClick={() => open(launchProduct)}>
            <ProductPhoto product={launchProduct} fit="contain" />
            <span className="tag">● {t('Релиз', 'Drop')}</span>
            <span className="timer">
              <Countdown>{(h, m, s) => `${h}:${m}:${s}`}</Countdown>
            </span>
            <span className="cap">
              <small>{launchProduct.brand}</small>
              <b>{t(launchProduct.name)}</b>
              <span>
                {t('Запись открыта', 'Entries open')} · {formatRub(launchProduct.price)}
              </span>
            </span>
          </button>
          <div className="v-sec">
            <span>{t('Новинки', 'New in')}</span>
            <span>{t('Всё', 'All')}</span>
          </div>
          <div className="v-grid">
            {feedItems.map((product) => (
              <button type="button" className="v-item" key={product.id} onClick={() => open(product)}>
                <span className="ph">
                  <ProductPhoto product={product} />
                </span>
                <small>{product.brand}</small>
                <b>{t(product.name)}</b>
                <span>{formatRub(product.price)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={cn('vs', !detail && 'off-right')} ref={detailScreenRef} aria-hidden={!detail}>
          {detail && (
            <>
              <div className="v-top">
                <button
                  type="button"
                  className="v-back"
                  onClick={() => setDetail(null)}
                  aria-label={t('Назад', 'Back')}
                >
                  ←
                </button>
                <CartButton count={cartCount} />
              </div>
              <div className="v-hero">
                <ProductPhoto product={detail} fit="contain" />
              </div>
              <small className="v-b">{detail.brand}</small>
              <h4 className="v-title">{t(detail.name)}</h4>
              <p className="v-maker">
                {t(detail.colorway)} · {formatRub(detail.price)}
              </p>
              <SizePicker product={detail} value={size} onChange={setSize} className="v-sizes" />
              <Passport
                product={detail}
                title={[t('Паспорт вещи', 'Item passport'), t(`${detail.edition} шт.`, `${detail.edition} pcs`)]}
              />
            </>
          )}
        </div>

        <div className={cn('v-buy', detail && 'on')}>
          <b>{detail ? formatRub(detail.price) : ''}</b>
          <button type="button" onClick={(e) => buy(e.currentTarget)}>
            {buyLabel(t, detail, hasEntered)}
          </button>
        </div>
      </div>
      {fly.phase !== 'idle' && <div className="v-fly" style={flyDotStyle(fly)} />}
      <div className={cn('v-toast', toast.message && 'on')} role="status">
        {toast.message}
      </div>
    </div>
  );
}

export function SeancePrototype() {
  const t = useT();
  return (
    <div className="showcase v-demo">
      <Phone />
      <a className="web-card" href={`${import.meta.env.BASE_URL}seance/`} target="_blank" rel="noopener noreferrer">
        <BrowserFrame title={t('séance · веб-магазин', 'séance · web store')}>
          <div className="web-prev">
            <div className="wp-hdr">
              <span>{t('Новинки · Релизы · Бренды', 'New in · Drops · Brands')}</span>
              <b>SÉANCE</b>
              <span>{t('Корзина (0)', 'Bag (0)')}</span>
            </div>
            <div className="wp-body">
              <div className="wp-art">
                <ProductPhoto product={launchProduct} fit="contain" />
              </div>
              <div className="wp-txt">
                <small>● {t('Релиз · запись открыта', 'Drop · sign-up open')}</small>
                <b>{t(launchProduct.name)}</b>
                <i>{t('Записаться на релиз', 'Sign up for the drop')}</i>
              </div>
            </div>
          </div>
        </BrowserFrame>
        <div className="web-go">
          {t('Открыть веб-магазин', 'Open the web store')} <i aria-hidden="true">↗</i>
        </div>
      </a>
    </div>
  );
}
