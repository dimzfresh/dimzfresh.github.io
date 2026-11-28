import { useState } from 'react';
import { ProductPhoto, products, useFormatRub, type Product } from '@/entities/product';
import { useT, type Translate } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import { useStoreActions } from '../model/cart';
import './Catalog.css';

const ALL = 'all';
const NEW_BADGE_COUNT = 2;
const SMALL_EDITION = 80;

const items = products.filter((product) => product.sale === 'stock');
const categoryKey = (product: Product) => product.category.ru;
const categories = [...new Map(items.map((product) => [categoryKey(product), product.category] as const)).values()];

function cardBadge(t: Translate, product: Product, index: number): string | null {
  if (index < NEW_BADGE_COUNT) return t('Новое', 'New');
  if (product.edition <= SMALL_EDITION) return `${t('Тираж', 'Edition of')} ${product.edition}`;
  return null;
}

export function Catalog() {
  const t = useT();
  const formatRub = useFormatRub();
  const [category, setCategory] = useState(ALL);
  const { addToCart, setOpenProductId } = useStoreActions();
  const visible = category === ALL ? items : items.filter((product) => categoryKey(product) === category);
  const filters = [
    { key: ALL, label: t('Всё', 'All') },
    ...categories.map((text) => ({ key: text.ru, label: t(text) })),
  ];

  return (
    <section className="new" id="new" aria-labelledby="new-title">
      <div className="sec-head">
        <h2 id="new-title">{t('Новинки', 'New in')}</h2>
        <div className="filters" role="group" aria-label={t('Категория', 'Category')}>
          {filters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              className={cn(category === filter.key && 'on')}
              aria-pressed={category === filter.key}
              onClick={() => setCategory(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid">
        {visible.map((product, index) => {
          const badge = cardBadge(t, product, index);
          return (
            <article className="card" key={product.id}>
              <div className="ph">
                <button
                  type="button"
                  className="ph-open"
                  onClick={() => setOpenProductId(product.id)}
                  aria-label={`${t('Открыть', 'Open')} ${t(product.name)}`}
                >
                  <ProductPhoto product={product} />
                </button>
                {badge && <span className="badge">{badge}</span>}
                <div className="quick">
                  <p>{t('Быстро в корзину', 'Quick add')}</p>
                  <div>
                    {product.sizes.map((size) => {
                      const isSoldOut = product.soldOut.includes(size);
                      return (
                        <button
                          key={size}
                          type="button"
                          disabled={isSoldOut}
                          className={cn(isSoldOut && 'out')}
                          onClick={() => addToCart(product.id, size)}
                          aria-label={`${t('В корзину', 'Add to bag')}: ${t(product.name)}, ${size}`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <button type="button" className="meta" onClick={() => setOpenProductId(product.id)}>
                <small>{product.brand}</small>
                <span>{t(product.name)}</span>
                <em>{t(product.colorway)}</em>
                <b>{formatRub(product.price)}</b>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
