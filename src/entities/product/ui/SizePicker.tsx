import { useT } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import type { Product } from '../model/products';

export function SizePicker({
  product,
  value,
  onChange,
  disabled,
  className = 'sizes',
}: {
  product: Pick<Product, 'sizes' | 'soldOut'>;
  value: string | null;
  onChange: (size: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  const t = useT();
  return (
    <div className={className} role="group" aria-label={t('Размер', 'Size')}>
      {product.sizes.map((size) => {
        const isSoldOut = product.soldOut.includes(size);
        return (
          <button
            key={size}
            type="button"
            disabled={disabled || isSoldOut}
            aria-pressed={value === size}
            className={cn(value === size && 'on', isSoldOut && 'out')}
            onClick={() => onChange(size)}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
