export type Terrain = {
  rows: number;
  cols: number;
  elevations: number[];
};

export function isTerrain(data: unknown): data is Terrain {
  if (typeof data !== 'object' || data === null) return false;
  if (!('rows' in data && 'cols' in data && 'elevations' in data)) return false;
  const { rows, cols, elevations } = data;
  return (
    typeof rows === 'number' &&
    typeof cols === 'number' &&
    Array.isArray(elevations) &&
    elevations.length === rows * cols
  );
}

export type ContourPoint = {
  x: number;
  z: number;
  e: number;
  major: boolean;
};

export type TerrainModel = {
  points: ContourPoint[];
  lo: number;
  hi: number;
  step: number;
};

export function buildContours(
  t: Terrain,
  { step = 80, majorEvery = 400, upsample = 2, dot = 0.0058 } = {},
): TerrainModel {
  const K = upsample;
  const R = (t.rows - 1) * K + 1;
  const C = (t.cols - 1) * K + 1;
  const g0 = (r: number, c: number) => t.elevations[r * t.cols + c] ?? 0;
  const G = new Float32Array(R * C);
  for (let i = 0; i < R; i++) {
    for (let j = 0; j < C; j++) {
      const y = i / K,
        x = j / K;
      const y0 = Math.min(t.rows - 2, Math.floor(y)),
        x0 = Math.min(t.cols - 2, Math.floor(x));
      const fy = y - y0,
        fx = x - x0;
      G[i * C + j] =
        (g0(y0, x0) * (1 - fx) + g0(y0, x0 + 1) * fx) * (1 - fy) +
        (g0(y0 + 1, x0) * (1 - fx) + g0(y0 + 1, x0 + 1) * fx) * fy;
    }
  }
  let lo = Infinity,
    hi = -Infinity;
  G.forEach((v) => {
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  });
  const at = (k: number) => G[k] ?? 0;
  const P = (i: number, j: number): [number, number] => [j / (C - 1) - 0.5, i / (R - 1) - 0.5];

  const points: ContourPoint[] = [];
  for (let lv = Math.ceil(lo / step) * step; lv < hi; lv += step) {
    const major = lv % majorEvery === 0;
    for (let i = 0; i < R - 1; i++) {
      for (let j = 0; j < C - 1; j++) {
        const a = at(i * C + j),
          b = at(i * C + j + 1),
          c = at((i + 1) * C + j + 1),
          d = at((i + 1) * C + j);
        const cross: [number, number][] = [];
        const edge = (v1: number, v2: number, p1: [number, number], p2: [number, number]) => {
          if (v1 < lv === v2 < lv) return;
          const f = (lv - v1) / (v2 - v1);
          cross.push([p1[0] + (p2[0] - p1[0]) * f, p1[1] + (p2[1] - p1[1]) * f]);
        };
        edge(a, b, P(i, j), P(i, j + 1));
        edge(b, c, P(i, j + 1), P(i + 1, j + 1));
        edge(c, d, P(i + 1, j + 1), P(i + 1, j));
        edge(d, a, P(i + 1, j), P(i, j));
        for (let k = 0; k + 1 < cross.length; k += 2) {
          const start = cross[k];
          const end = cross[k + 1];
          if (!start || !end) continue;
          const [x1, z1] = start;
          const [x2, z2] = end;
          const n = Math.max(1, Math.round(Math.hypot(x2 - x1, z2 - z1) / dot));
          for (let s = 0; s < n; s++)
            points.push({ x: x1 + ((x2 - x1) * s) / n, z: z1 + ((z2 - z1) * s) / n, e: lv, major });
        }
      }
    }
  }

  return { points, lo, hi, step };
}
