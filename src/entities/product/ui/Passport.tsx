import { useT } from '@/shared/i18n';
import type { Product } from '../model/products';

export function Passport({ product, title }: { product: Product; title?: [string, string] }) {
  const t = useT();
  return (
    <div className="pass">
      {title && (
        <div>
          <span>{title[0]}</span>
          <span>{title[1]}</span>
        </div>
      )}
      {product.passport.map(([label, value]) => (
        <div key={label.ru}>
          <span>{t(label)}</span>
          <b>{t(value)}</b>
        </div>
      ))}
    </div>
  );
}
