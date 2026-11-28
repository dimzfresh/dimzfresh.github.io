import { useEffect } from 'react';
import { useLang, useT } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import { LangSwitch } from '@/shared/ui';
import { StoreProvider, useCart, useStoreActions } from '../model/cart';
// Общие правила страницы должны идти раньше стилей секций, которые их перекрывают.
import './store.css';
import { Calendar } from './Calendar';
import { Catalog } from './Catalog';
import { AppPromo, Brands, Journal, StoreFooter } from './Editorial';
import { Launch } from './Launch';
import { CartDrawer, ProductSheet, Toast } from './Overlays';
import './SeancePage.css';

const titles = {
  ru: 'SÉANCE — одежда, релизы и журнал · концепт',
  en: 'SÉANCE — clothing, drops and journal · concept',
};
const descriptions = {
  ru: 'Концепт магазина одежды SÉANCE: релизы с записью, паспорт вещи и прозрачная цена.',
  en: 'SÉANCE clothing store concept: entry-based drops, item passports and transparent pricing.',
};

function useDocumentMeta() {
  const lang = useLang();
  useEffect(() => {
    document.title = titles[lang];
    document.querySelector('meta[name="description"]')?.setAttribute('content', descriptions[lang]);
  }, [lang]);
}

function Header() {
  const { lines, addedCount } = useCart();
  const { setCartOpen, showToast } = useStoreActions();
  const t = useT();
  return (
    <>
      <div className="promo">
        <span>{t('Концепт · бренды и товары вымышлены', 'Concept · brands and products are fictional')}</span>
        <span>{t('Примерка перед оплатой', 'Try on before you pay')}</span>
        <a href={import.meta.env.BASE_URL}>{t('← к портфолио', '← Back to portfolio')}</a>
      </div>
      <header className="hdr">
        <nav className="hdr-l" aria-label={t('Разделы', 'Sections')}>
          <a href="#new">{t('Новинки', 'New in')}</a>
          <a href="#launch">{t('Релизы', 'Drops')}</a>
          <a href="#brands">{t('Бренды', 'Brands')}</a>
          <a href="#journal">{t('Журнал', 'Journal')}</a>
        </nav>
        <a className="logo" href="#launch" aria-label={t('SÉANCE — к релизу', 'SÉANCE — to the drop')}>
          SÉANCE
          <i aria-hidden="true" />
        </a>
        <div className="hdr-r">
          <LangSwitch />
          <button
            type="button"
            className="link"
            onClick={() => showToast(t('Поиск в демо не подключён', 'Search isn’t available in the demo'))}
          >
            {t('Поиск', 'Search')}
          </button>
          {/* смена key перезапускает анимацию bump */}
          <button
            type="button"
            key={addedCount}
            className={cn('link cart-btn', addedCount > 0 && 'bump')}
            onClick={() => setCartOpen(true)}
            aria-label={t(`Корзина, товаров: ${lines.length}`, `Bag, ${lines.length} items`)}
          >
            {t('Корзина', 'Bag')} (<b>{lines.length}</b>)
          </button>
        </div>
      </header>
    </>
  );
}

export function SeancePage() {
  useDocumentMeta();
  return (
    <StoreProvider>
      <Header />
      <main>
        <Launch />
        <Calendar />
        <Catalog />
        <Journal />
        <Brands />
        <AppPromo />
      </main>
      <StoreFooter />
      <ProductSheet />
      <CartDrawer />
      <Toast />
    </StoreProvider>
  );
}
