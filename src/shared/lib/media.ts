export function watchMedia(query: string, cb: () => void): () => void {
  if (typeof matchMedia !== 'function') return () => {};
  const mq = matchMedia(query);
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', cb);
    return () => mq.removeEventListener('change', cb);
  }
  // Старые WebView знают только addListener.
  mq.addListener(cb);
  return () => mq.removeListener(cb);
}

export const mediaMatches = (query: string) => (typeof matchMedia === 'function' ? matchMedia(query).matches : false);

export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
