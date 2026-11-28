import type { CSSProperties } from 'react';
import { useT } from '@/shared/i18n';
import { PRICE_PARTS, type Product } from '../model/products';
import { pricePart, useFormatRub } from '../lib/format';

type BarStyle = CSSProperties & { '--w': number; '--c': string };
type LegendStyle = CSSProperties & { '--c': string };

export function PriceSplit({ product }: { product: Product }) {
  const t = useT();
  const formatRub = useFormatRub();
  return (
    <div className="split">
      <div className="bar" aria-hidden="true">
        {PRICE_PARTS.map(({ key, color }) => {
          const style: BarStyle = { '--w': product.split[key], '--c': color };
          return <i key={key} style={style} />;
        })}
      </div>
      <ul>
        {PRICE_PARTS.map(({ key, label, color }) => {
          const style: LegendStyle = { '--c': color };
          return (
            <li key={key} style={style}>
              {t(label)}
              <b>{formatRub(pricePart(product, key))}</b>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
