import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  defaultSize,
  Passport,
  PriceSplit,
  productById,
  ProductPhoto,
  SizePicker,
  useFormatRub,
  type Product,
  type ProductId,
} from '@/entities/product';
import { useT, type Translate } from '@/shared/i18n';
import { useDialogFocus, useEscape } from '@/shared/lib/dialog';
import { cn } from '@/shared/lib/cn';
import { useCart, useStoreActions, useStoreUi, useToastMessage } from '../model/cart';
import './Overlays.css';

const CLOSE_AFTER_ADD_MS = 400;

function primaryLabel(t: Translate, product: Product, size: string | null): string {
  if (product.sale === 'drop') return t('Записаться на релиз ↓', 'Enter the drop ↓');
  if (size) return t(`В корзину · ${size}`, `Add to bag · ${size}`);
  return t('Выберите размер', 'Select a size');
}

type PickedSize = { productId: ProductId; size: string };

function selectedSize(product: Product, picked: PickedSize | null): string | null {
  if (picked?.productId === product.id) return picked.size;
  return defaultSize(product);
}

function scrollToLaunch() {
  document.getElementById('launch')?.scrollIntoView({ behavior: 'smooth' });
}

export function ProductSheet() {
  const { openProductId } = useStoreUi();
  const { setOpenProductId } = useStoreActions();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef(0);
  const [picked, setPicked] = useState<PickedSize | null>(null);
  const isOpen = openProductId !== null;
  const close = () => setOpenProductId(null);
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  useEscape(close, isOpen);
  useDialogFocus(isOpen, closeButtonRef);

  const closeAfterAdd = (id: ProductId) => {
    clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(
      () => setOpenProductId((current) => (current === id ? null : current)),
      CLOSE_AFTER_ADD_MS,
    );
  };

  return (
    <div className={cn('sheet', isOpen && 'on')} inert={!isOpen}>
      <div className="scrim" onClick={close} />
      {isOpen && (
        <ProductDetails
          product={productById(openProductId)}
          picked={picked}
          onPick={setPicked}
          closeButtonRef={closeButtonRef}
          onClose={close}
          onAdded={closeAfterAdd}
        />
      )}
    </div>
  );
}

function ProductDetails({
  product,
  picked,
  onPick,
  closeButtonRef,
  onClose,
  onAdded,
}: {
  product: Product;
  picked: PickedSize | null;
  onPick: (picked: PickedSize) => void;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onAdded: (id: ProductId) => void;
}) {
  const { addToCart, showToast } = useStoreActions();
  const t = useT();
  const formatRub = useFormatRub();
  const size = selectedSize(product, picked);
  const pickSize = (nextSize: string) => onPick({ productId: product.id, size: nextSize });

  const addAndClose = () => {
    if (!size) {
      showToast(t('Сначала выберите размер', 'Choose a size first'));
      return;
    }
    addToCart(product.id, size);
    onAdded(product.id);
  };

  const goToLaunch = () => {
    onClose();
    scrollToLaunch();
  };

  return (
    <article className="pdp" role="dialog" aria-modal="true" aria-labelledby="p-name">
      <button ref={closeButtonRef} type="button" className="x" onClick={onClose} aria-label={t('Закрыть', 'Close')}>
        ✕
      </button>
      <div className="pdp-art">
        <ProductPhoto product={product} fit="contain" />
      </div>
      <div className="pdp-body">
        <p className="brandname">{product.brand}</p>
        <h3 id="p-name">{t(product.name)}</h3>
        <p className="muted">
          {t(product.colorway)} · {t('тираж', 'edition of')} {product.edition}
        </p>
        <p className="pdp-price">{formatRub(product.price)}</p>
        <p className="label">{t('Размер', 'Size')}</p>
        <SizePicker product={product} value={size} onChange={pickSize} />
        <button type="button" className="btn wide" onClick={product.sale === 'drop' ? goToLaunch : addAndClose}>
          {primaryLabel(t, product, size)}
        </button>
        <p className="pdp-story">{t(product.story)}</p>
        <details open>
          <summary>{t('Паспорт вещи', 'Item passport')}</summary>
          <Passport product={product} />
        </details>
        <details open>
          <summary>{t('Из чего цена', 'Price breakdown')}</summary>
          <PriceSplit product={product} />
        </details>
      </div>
    </article>
  );
}

export function CartDrawer() {
  const { lines, total } = useCart();
  const { isCartOpen } = useStoreUi();
  const { removeFromCart, setCartOpen, showToast } = useStoreActions();
  const t = useT();
  const formatRub = useFormatRub();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const close = () => setCartOpen(false);
  useEscape(close, isCartOpen);
  useDialogFocus(isCartOpen, closeButtonRef);

  const pay = () => {
    showToast(
      lines.length
        ? t('Демо: здесь откроется Apple Pay', 'Demo: Apple Pay would open here')
        : t('Корзина пуста', 'Your bag is empty'),
    );
  };

  return (
    <aside className={cn('drawer', isCartOpen && 'on')} inert={!isCartOpen}>
      <div className="scrim" onClick={close} />
      <div className="drawer-card" role="dialog" aria-modal="true" aria-label={t('Корзина', 'Bag')}>
        <div className="drawer-head">
          <h3>{t('Корзина', 'Bag')}</h3>
          <button
            ref={closeButtonRef}
            type="button"
            className="x"
            onClick={close}
            aria-label={t('Закрыть корзину', 'Close bag')}
          >
            ✕
          </button>
        </div>
        <div className="cart-list">
          {lines.length === 0 && <p className="empty">{t('В корзине пусто', 'Your bag is empty')}</p>}
          {lines.map(({ uid, product, size }) => (
            <div className="line" key={uid}>
              <i>
                <ProductPhoto product={product} />
              </i>
              <div>
                <small>{product.brand}</small>
                {t(product.name)}
                <em>
                  {t(product.colorway)} · {size}
                </em>
                <button
                  type="button"
                  onClick={() => removeFromCart(uid)}
                  aria-label={`${t('Удалить', 'Remove')}: ${t(product.name)}, ${size}`}
                >
                  {t('Удалить', 'Remove')}
                </button>
              </div>
              <b>{formatRub(product.price)}</b>
            </div>
          ))}
        </div>
        <div className="drawer-foot">
          <div className="total">
            <span>{t('Итого', 'Total')}</span>
            <b>{formatRub(total)}</b>
          </div>
          <button type="button" className="btn wide pay" onClick={pay}>
            {t('Оплатить · Apple Pay', 'Pay · Apple Pay')}
          </button>
          <p className="fine">
            {t('Демо: оплаты нет, ничего не списывается.', 'Demo: no payment is taken, nothing is charged.')}
          </p>
        </div>
      </div>
    </aside>
  );
}

export function Toast() {
  const message = useToastMessage();
  return (
    <div className={cn('toast', message && 'on')} role="status">
      {message}
    </div>
  );
}
