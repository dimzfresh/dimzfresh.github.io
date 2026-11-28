export const between = (min: number, max: number) => min + Math.random() * (max - min);

export function pick<T>(items: readonly [T, ...T[]]): T {
  return items[Math.floor(Math.random() * items.length)] ?? items[0];
}
