import { asset } from '@/shared/config';
import { cn } from '@/shared/lib/cn';
import './avatar.css';

export function Avatar({ size, ring = false, className }: { size: number; ring?: boolean; className?: string }) {
  return (
    <span className={cn('avatar', ring && 'ring', className)} style={{ width: size, height: size }}>
      <img src={asset('avatar.webp')} alt="" width={size} height={size} />
    </span>
  );
}
