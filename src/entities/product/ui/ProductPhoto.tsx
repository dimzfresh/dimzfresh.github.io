import { useT } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import type { Product } from '../model/products';

export function ProductPhoto({
  product,
  fit = 'cover',
  className,
}: {
  product: Product;
  fit?: 'cover' | 'contain';
  className?: string;
}) {
  const t = useT();
  return (
    <img
      className={cn('pimg', fit === 'contain' && 'contain', className)}
      src={product.photo}
      alt={t(product.name)}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}
