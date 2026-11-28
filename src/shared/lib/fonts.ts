const FAMILIES = {
  plex: 'IBM+Plex+Sans:wght@500;600;700',
  nunito: 'Nunito:wght@700;800;900',
  garamond: 'EB+Garamond:ital@0;1',
} as const;
const loaded = new Set<string>();

export function loadFonts(...names: (keyof typeof FAMILIES)[]) {
  if (typeof document === 'undefined') return;
  const todo = names.filter((n) => !loaded.has(n));
  if (!todo.length) return;
  todo.forEach((n) => loaded.add(n));
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${todo.map((n) => `family=${FAMILIES[n]}`).join('&')}&display=swap`;
  document.head.append(link);
}
