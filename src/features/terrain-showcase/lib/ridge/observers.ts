import { withSignal } from './events';
const WINDOW_RESIZE_DEBOUNCE_MS = 120;
const ELEMENT_RESIZE_DEBOUNCE_MS = 60;

export function watchVisibility(root: HTMLElement, onChange: (visible: boolean) => void, signal?: AbortSignal): void {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      const last = entries.at(-1);
      if (last) onChange(last.isIntersecting);
    });
    io.observe(root);
    signal?.addEventListener('abort', () => io.disconnect(), { once: true });
  }
  document.addEventListener('visibilitychange', () => onChange(!document.hidden), withSignal(signal));
}

/** Окно ОС меняет размер без события resize у window, поэтому следим и за самим контейнером. */
export function watchResize(root: HTMLElement, onResize: () => void, signal?: AbortSignal): void {
  let timer = 0;
  const schedule = (ms: number) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(onResize, ms);
  };
  window.addEventListener('resize', () => schedule(WINDOW_RESIZE_DEBOUNCE_MS), withSignal(signal));
  const ro = 'ResizeObserver' in window ? new ResizeObserver(() => schedule(ELEMENT_RESIZE_DEBOUNCE_MS)) : null;
  ro?.observe(root);
  signal?.addEventListener(
    'abort',
    () => {
      ro?.disconnect();
      window.clearTimeout(timer);
    },
    { once: true },
  );
}
