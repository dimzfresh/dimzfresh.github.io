import { INTRO } from './intro';
import { clamp01 } from './math';
import type { Grid, Shading, Surface } from './types';

const HEIGHT_GAMMA = 0.68;
const NORMAL_Y = 20;
const LIGHT_X = -0.55;
const LIGHT_Y = 0.8;
const LIGHT_Z = -0.42;
const AMBIENT = 0.25;
const DIFFUSE = 0.75;
const HASH_SEED = 12.9898;
const HASH_SCALE = 43758.5453;

function unitJitter(i: number): number {
  const hash = Math.sin(i * HASH_SEED) * HASH_SCALE;
  return hash - Math.floor(hash);
}

export function buildSurface({ rows, cols, elev, low, high }: Grid): Surface {
  const n = rows * cols;
  const nx = new Float32Array(n);
  const nz = new Float32Array(n);
  const nh = new Float32Array(n);
  const fallDelay = new Float32Array(n);
  const { start, spread, jitter } = INTRO.fall;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      nx[i] = c / Math.max(cols - 1, 1) - 0.5;
      nz[i] = r / Math.max(rows - 1, 1) - 0.5;
      nh[i] = ((elev[i] ?? 0) - low) / (high - low);
      // дальние ряды (малый r) ложатся первыми — волна идёт на зрителя
      fallDelay[i] = start + spread * (r / Math.max(rows - 1, 1)) + jitter * unitJitter(i);
    }
  }
  return { nx, nz, nh, fallDelay };
}

/** Северо-западный свет по локальному уклону. */
function slopeLight({ rows, cols, elev }: Grid, i: number): number {
  const c = i % cols;
  const r = (i - c) / cols;
  const e0 = elev[i] ?? 0;
  const eE = elev[r * cols + Math.min(cols - 1, c + 1)] ?? 0;
  const eS = elev[Math.min(rows - 1, r + 1) * cols + c] ?? 0;
  const nxN = -(eE - e0);
  const nzN = -(eS - e0);
  const inv = 1 / Math.sqrt(nxN * nxN + NORMAL_Y * NORMAL_Y + nzN * nzN);
  const lit = (LIGHT_X * nxN + LIGHT_Y * NORMAL_Y + LIGHT_Z * nzN) * inv;
  return clamp01(AMBIENT + DIFFUSE * lit);
}

export function shadeSurface(grid: Grid, nh: Float32Array): Shading {
  const n = grid.rows * grid.cols;
  const ngam = new Float32Array(n);
  const shade = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    ngam[i] = Math.pow(nh[i] ?? 0, HEIGHT_GAMMA);
    shade[i] = slopeLight(grid, i);
  }
  return { ngam, shade };
}
