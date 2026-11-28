import type { Grid, TerrainData } from './types';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isPositiveInt(value: unknown): value is number {
  return Number.isInteger(value) && isFiniteNumber(value) && value > 0;
}

function isNumberArray(value: unknown): value is number[] {
  return Array.isArray(value) && value.every(isFiniteNumber);
}

export function isTerrainData(value: unknown): value is TerrainData {
  if (!isRecord(value)) return false;
  const { rows, cols, elevations, top, mid, base, place } = value;
  return (
    isPositiveInt(rows) &&
    isPositiveInt(cols) &&
    isNumberArray(elevations) &&
    elevations.length === rows * cols &&
    isFiniteNumber(top) &&
    isFiniteNumber(mid) &&
    isFiniteNumber(base) &&
    (place === undefined || typeof place === 'string')
  );
}

// fetch без signal: кэш переживает отдельные монтирования, а неудачные загрузки из него удаляются
const terrainCache = new Map<string, Promise<TerrainData>>();

async function fetchTerrain(src: string): Promise<TerrainData> {
  const res = await fetch(src);
  if (!res.ok) throw new Error(`terrain ${res.status}`);
  const json: unknown = await res.json();
  if (!isTerrainData(json)) throw new Error('terrain: unexpected data shape');
  return json;
}

export function loadTerrain(src: string): Promise<TerrainData> {
  let pending = terrainCache.get(src);
  if (!pending) {
    pending = fetchTerrain(src);
    pending.catch(() => terrainCache.delete(src));
    terrainCache.set(src, pending);
  }
  return pending;
}

export function abortable<T>(promise: Promise<T>, signal?: AbortSignal): Promise<T> {
  if (!signal) return promise;
  const abortError = () => new DOMException('Aborted', 'AbortError');
  if (signal.aborted) return Promise.reject(abortError());
  return new Promise<T>((resolve, reject) => {
    const onAbort = () => reject(abortError());
    signal.addEventListener('abort', onAbort, { once: true });
    promise.then(resolve, reject).finally(() => signal.removeEventListener('abort', onAbort));
  });
}

const SMOOTH_CENTER_WEIGHT = 2;

function densifyRows(src: readonly number[], rows: number, cols: number): Float32Array {
  const out = new Float32Array((rows * 2 - 1) * cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) out[r * 2 * cols + c] = src[r * cols + c] ?? 0;
    if (r + 1 >= rows) continue;
    for (let c = 0; c < cols; c++) {
      out[(r * 2 + 1) * cols + c] = ((src[r * cols + c] ?? 0) + (src[(r + 1) * cols + c] ?? 0)) * 0.5;
    }
  }
  return out;
}

function densifyCols(src: Float32Array, rows: number, cols: number): Float32Array {
  const outCols = cols * 2 - 1;
  const out = new Float32Array(rows * outCols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out[r * outCols + c * 2] = src[r * cols + c] ?? 0;
      if (c + 1 < cols) {
        out[r * outCols + c * 2 + 1] = ((src[r * cols + c] ?? 0) + (src[r * cols + c + 1] ?? 0)) * 0.5;
      }
    }
  }
  return out;
}

function smooth3x3(src: Float32Array, rows: number, cols: number): Float32Array {
  const out = new Float32Array(rows * cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let sum = 0;
      let weight = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const rr = r + dr;
          const cc = c + dc;
          if (rr < 0 || rr >= rows || cc < 0 || cc >= cols) continue;
          const k = dr === 0 && dc === 0 ? SMOOTH_CENTER_WEIGHT : 1;
          sum += (src[rr * cols + cc] ?? 0) * k;
          weight += k;
        }
      }
      out[r * cols + c] = sum / weight;
    }
  }
  return out;
}

function elevationRange(elev: Float32Array): { low: number; high: number } {
  let low = Infinity;
  let high = -Infinity;
  for (const v of elev) {
    if (v < low) low = v;
    if (v > high) high = v;
  }
  if (high <= low) high = low + 1;
  return { low, high };
}

export function buildGrid({ rows: srcRows, cols: srcCols, elevations }: TerrainData): Grid {
  const rows = srcRows * 2 - 1;
  const cols = srcCols * 2 - 1;
  const raw = densifyCols(densifyRows(elevations, srcRows, srcCols), rows, srcCols);
  const elev = smooth3x3(raw, rows, cols);
  return { rows, cols, elev, ...elevationRange(elev) };
}
