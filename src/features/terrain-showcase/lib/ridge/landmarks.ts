import type { Grid, Landform, Landmark, Range, TerrainData, WeatherPin, WeatherTarget } from './types';

const ROSA: readonly Landmark[] = [
  { elev: 2509, kind: 'peak', name: { ru: 'Каменный столб', en: 'Stone Pillar' } },
  { elev: 2320, kind: 'peak', name: { ru: 'Роза Пик', en: 'Rosa Peak' } },
  { elev: 1725, kind: 'south', name: { ru: 'Псехако', en: 'Psekhako' } },
  { elev: 1170, kind: 'plateau', name: { ru: 'Роза Плато', en: 'Rosa Plateau' } },
  { elev: 560, kind: 'valley', name: { ru: 'Роза Долина', en: 'Rosa Valley' } },
];

const ZERMATT: readonly Landmark[] = [
  {
    elev: 4478,
    kind: 'peak',
    name: { ru: 'Маттерхорн', en: 'Matterhorn', de: 'Matterhorn', fr: 'Cervin', it: 'Cervino' },
  },
  {
    elev: 3883,
    kind: 'peak',
    name: {
      ru: 'Кляйн Маттерхорн',
      en: 'Klein Matterhorn',
      de: 'Klein Matterhorn',
      fr: 'Petit Cervin',
      it: 'Piccolo Cervino',
    },
  },
  {
    elev: 3089,
    kind: 'plateau',
    name: { ru: 'Горнерграт', en: 'Gornergrat', de: 'Gornergrat', fr: 'Gornergrat', it: 'Gornergrat' },
  },
  {
    elev: 2583,
    kind: 'south',
    name: { ru: 'Шварцзее', en: 'Schwarzsee', de: 'Schwarzsee', fr: 'Schwarzsee', it: 'Schwarzsee' },
  },
  {
    elev: 1608,
    kind: 'valley',
    name: { ru: 'Церматт', en: 'Zermatt', de: 'Zermatt', fr: 'Zermatt', it: 'Zermatt' },
  },
];

const LANDMARKS: Readonly<Record<string, readonly Landmark[]>> = { rosa: ROSA, zermatt: ZERMATT };

export const DEFAULT_PLACE = 'rosa';

const LANDMARK_MIN_MARGIN = 3;
const LANDMARK_MARGIN_DIVISOR = 16;
const LANDMARK_MIN_SPACING = 10;
const LANDMARK_SPACING_DIVISOR = 7;
const PIN_MARGIN_DIVISOR = 8;
const PIN_CLEARANCE_MIN = 8;
const PIN_CLEARANCE_DIVISOR = 10;

const TOP_BAND: Range = [0.02, 0.28];
const MID_BAND: Range = [0.35, 0.62];
const BASE_BAND: Range = [0.68, 0.98];

type TierTemps = { readonly top: number; readonly mid: number; readonly base: number };
const TEMPS_RU: TierTemps = { top: -11, mid: -2, base: 4 };
const TEMPS_DEFAULT: TierTemps = { top: -12, mid: -3, base: 2 };

function rowOf(i: number, cols: number): number {
  return (i / cols) | 0;
}

function gridDistance(a: number, b: number, cols: number): number {
  return Math.hypot(rowOf(a, cols) - rowOf(b, cols), (a % cols) - (b % cols));
}

export function weatherTargets(data: TerrainData, lang: string): WeatherTarget[] {
  const temps = lang === 'ru' ? TEMPS_RU : TEMPS_DEFAULT;
  return [
    { elev: data.top, temp: temps.top, band: TOP_BAND },
    { elev: data.mid, temp: temps.mid, band: MID_BAND },
    { elev: data.base, temp: temps.base, band: BASE_BAND },
  ];
}

function findPin({ rows, cols, elev }: Grid, target: WeatherTarget, margin: number): WeatherPin {
  let bestScore = Infinity;
  let best = 0;
  const r0 = Math.floor(rows * target.band[0]);
  const r1 = Math.min(rows, Math.ceil(rows * target.band[1]));
  for (let r = r0; r < r1; r++) {
    for (let c = margin; c < cols - margin; c++) {
      const i = r * cols + c;
      const score = Math.abs((elev[i] ?? 0) - target.elev);
      if (score < bestScore) {
        bestScore = score;
        best = i;
      }
    }
  }
  return { i: best, elev: elev[best] ?? 0, temp: target.temp };
}

export function findPins(grid: Grid, targets: readonly WeatherTarget[]): WeatherPin[] {
  const margin = Math.max(Math.floor(grid.cols / PIN_MARGIN_DIVISOR), 1);
  return targets.map((target) => findPin(grid, target, margin));
}

function isFarFromAll(i: number, picked: readonly Landform[], cols: number, minDist: number): boolean {
  return picked.every((p) => gridDistance(i, p.i, cols) >= minDist);
}

export function findLandmarks(grid: Grid, place: string, lang: string): Landform[] {
  const { rows, cols, elev } = grid;
  const catalog = LANDMARKS[place] ?? ROSA;
  const margin = Math.max(LANDMARK_MIN_MARGIN, Math.floor(cols / LANDMARK_MARGIN_DIVISOR));
  const minDist = Math.max(LANDMARK_MIN_SPACING, Math.floor(Math.min(rows, cols) / LANDMARK_SPACING_DIVISOR));
  const picked: Landform[] = [];

  for (const mark of catalog) {
    let best = -1;
    let bestErr = Infinity;
    for (let r = margin; r < rows - margin; r++) {
      for (let c = margin; c < cols - margin; c++) {
        const i = r * cols + c;
        if (!isFarFromAll(i, picked, cols, minDist)) continue;
        const err = Math.abs((elev[i] ?? 0) - mark.elev);
        if (best < 0 || err < bestErr) {
          best = i;
          bestErr = err;
        }
      }
    }
    if (best < 0) continue;
    picked.push({ i: best, elev: elev[best] ?? 0, label: mark.name[lang] ?? mark.name.en, kind: mark.kind });
  }
  return picked;
}

export function dropPinsNearLandforms(
  pins: readonly WeatherPin[],
  landforms: readonly Landform[],
  grid: Grid,
): WeatherPin[] {
  const clearance = Math.max(PIN_CLEARANCE_MIN, Math.min(grid.rows, grid.cols) / PIN_CLEARANCE_DIVISOR);
  return pins.filter((pin) => !landforms.some((f) => gridDistance(pin.i, f.i, grid.cols) < clearance));
}
