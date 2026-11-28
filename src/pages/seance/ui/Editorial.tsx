import { launchProduct, productById, ProductPhoto, products, type ProductId } from '@/entities/product';
import { useI18n, useT } from '@/shared/i18n';
import { Countdown } from '@/shared/ui';
import { useStoreActions } from '../model/cart';
import './Editorial.css';

type Brand = { name: string; firstProductId: ProductId; count: number };

const coat = productById('coat');

const compareCodeUnits = (a: string, b: string) => {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
};

const brands = [
  ...products
    .reduce((acc, product) => {
      const brand = acc.get(product.brand);
      if (brand) brand.count += 1;
      else acc.set(product.brand, { name: product.brand, firstProductId: product.id, count: 1 });
      return acc;
    }, new Map<string, Brand>())
    .values(),
].sort((a, b) => compareCodeUnits(a.name, b.name));

export function Journal() {
  const { setOpenProductId } = useStoreActions();
  const t = useT();
  return (
    <section className="journal" id="journal" aria-labelledby="j-title">
      <div className="j-art">
        <ProductPhoto product={coat} fit="contain" />
      </div>
      <div className="j-text">
        <p className="eyebrow light">{t('Журнал · 6 минут', 'Journal · 6 min read')}</p>
        <h2 id="j-title">
          {t('Плащ, который ', 'A trench coat that ')}
          <em>{t('переживёт три моды', 'will outlast three trends')}</em>
        </h2>
        <p>
          {t(
            'Поговорили с Atelier Brume о габардине, о том, почему пуговицы из кориана лучше рога, и о том, сколько раз можно перешить подкладку.',
            'We talked to Atelier Brume about gabardine, why Corian buttons beat horn, and how many times a lining can be replaced.',
          )}
        </p>
        <button type="button" className="btn light" onClick={() => setOpenProductId(coat.id)}>
          {t('Смотреть плащ', 'View the coat')}
        </button>
      </div>
    </section>
  );
}

export function Brands() {
  const { setOpenProductId } = useStoreActions();
  const { t, plural } = useI18n();
  return (
    <section className="brands" id="brands" aria-labelledby="brands-title">
      <div className="sec-head">
        <h2 id="brands-title">{t('Бренды', 'Brands')}</h2>
        <span className="muted">{t('Только небольшие производства', 'Small-batch makers only')}</span>
      </div>
      <div className="brand-list">
        {brands.map(({ name, firstProductId, count }) => {
          const stock = `${count} ${plural(count, ['вещь', 'вещи', 'вещей'], ['item', 'items'])} ${t('в наличии', 'in stock')}`;
          return (
            <button
              type="button"
              className="brand-row"
              key={name}
              onClick={() => setOpenProductId(firstProductId)}
              aria-label={`${name}: ${stock}. ${t('Открыть товары бренда', 'Open brand products')}`}
            >
              {name}
              <span>{stock}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function AppPromo() {
  const { t, locale } = useI18n();
  const today = new Date().toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' });
  const lockDate = today.charAt(0).toUpperCase() + today.slice(1);
  return (
    <section className="app" aria-labelledby="app-title">
      <div>
        <p className="eyebrow">{t('Приложение SÉANCE', 'The SÉANCE app')}</p>
        <h2 id="app-title">
          {t('Релиз начинается', 'The drop starts')}
          <br />
          <em>{t('на экране блокировки', 'on your lock screen')}</em>
        </h2>
        <p className="muted">
          {t(
            'Live Activity с обратным отсчётом, запись в один тап и Apple Pay. Паспорт каждой вещи доступен офлайн.',
            'A Live Activity countdown, one-tap entry and Apple Pay. Every item’s passport works offline.',
          )}
        </p>
      </div>
      <div className="lock" aria-hidden="true">
        <div className="lock-time">9:41</div>
        <div className="lock-date">{lockDate}</div>
        <div className="la">
          <div className="la-ic">S</div>
          <div>
            <b>{t(launchProduct.name)}</b>
            <span>{t('запись закроется через', 'entries close in')}</span>
          </div>
          <em>
            <Countdown>{(h, m) => `${h}:${m}`}</Countdown>
          </em>
        </div>
      </div>
    </section>
  );
}

export function StoreFooter() {
  const t = useT();
  return (
    <footer className="ftr">
      <div className="ftr-cols">
        <div>
          <b>{t('Покупателям', 'Customer care')}</b>
          <span>{t('Доставка и примерка', 'Delivery & try-on')}</span>
          <span>{t('Возврат 30 дней', '30-day returns')}</span>
          <span>{t('Как работают релизы', 'How drops work')}</span>
        </div>
        <div>
          <b>SÉANCE</b>
          <span>{t('Журнал', 'Journal')}</span>
          <span>{t('Бренды', 'Brands')}</span>
          <span>{t('Приложение', 'App')}</span>
        </div>
        <div>
          <b>{t('Концепт', 'Concept')}</b>
          <span>{t('Бренды и товары вымышлены', 'Brands and products are fictional')}</span>
          <span>
            {t('Дизайн и код — Дмитрий Зябликов', 'Design & code — Dmitrii Ziablikov')}, {new Date().getFullYear()}
          </span>
        </div>
      </div>
      <div className="ftr-logo" aria-hidden="true">
        SÉANCE
      </div>
    </footer>
  );
}
