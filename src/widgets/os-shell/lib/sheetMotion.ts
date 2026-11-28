const OPEN_MS = 480;
const CLOSE_MS = 380;

export function iconTransform(origin: DOMRect | null) {
  if (!origin) return 'translateY(100%)';
  return `translate(${origin.left}px, ${origin.top}px) scale(${origin.width / innerWidth}, ${origin.height / innerHeight})`;
}

export function animateSheetOpen(sheet: HTMLElement, origin: DOMRect | null) {
  sheet.animate(
    [
      { transform: iconTransform(origin), borderRadius: '60px', opacity: 0.4 },
      { transform: 'none', borderRadius: '0px', opacity: 1 },
    ],
    { duration: OPEN_MS, easing: 'cubic-bezier(.2,.8,.2,1)' },
  );
}

export function animateSheetClose(sheet: HTMLElement, origin: DOMRect | null) {
  return sheet.animate(
    [
      { transform: sheet.style.transform || 'none', borderRadius: '24px', opacity: 1 },
      { transform: iconTransform(origin), borderRadius: '60px', opacity: 0 },
    ],
    { duration: CLOSE_MS, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' },
  );
}

export function resetSheetStyle(sheet: HTMLElement) {
  sheet.classList.remove('closing');
  sheet.style.transform = '';
  sheet.style.borderRadius = '';
}
