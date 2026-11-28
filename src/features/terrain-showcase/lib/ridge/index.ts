import { coast, isCameraMoving } from './camera';
import { formatElev, labelsFor } from './i18n';
import { attachPointerInput } from './input';
import { INTRO, completeIntro, stepIntro, stepReveal } from './intro';
import { DEFAULT_PLACE, dropPinsNearLandforms, findLandmarks, findPins, weatherTargets } from './landmarks';
import { createFrameLoop } from './loop';
import { watchResize, watchVisibility } from './observers';
import { createBuffers, nearestIndex, project } from './projection';
import { drawFrame } from './render';
import { buildSurface, shadeSurface } from './scene';
import { abortable, buildGrid, loadTerrain } from './terrain';
import { fitCanvas } from './viewport';
import type { Labels, RenderContext, Scene, TerrainData, ViewState, Viewport } from './types';

const DEFAULT_LANG = 'ru';
const SHOW_PLACE_AT = 0.25;
const SHOW_HINT_AT = 0.55;

type Hud = {
  readonly place: HTMLSpanElement;
  readonly probe: HTMLSpanElement;
  readonly hint: HTMLParagraphElement;
};

function element<K extends keyof HTMLElementTagNameMap>(tag: K, className: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function createDom(root: HTMLElement, labels: Labels): { canvas: HTMLCanvasElement; hud: Hud } {
  const canvas = element('canvas', 'ridge-canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', labels.aria);

  const hud: Hud = {
    place: element('span', 'ridge-place'),
    probe: element('span', 'ridge-probe'),
    hint: element('p', 'ridge-hint'),
  };
  hud.probe.hidden = true;
  const telemetry = element('div', 'ridge-telemetry');
  telemetry.append(hud.place, hud.probe);
  const hudRoot = element('div', 'ridge-hud');
  hudRoot.append(telemetry, hud.hint);

  root.append(canvas, hudRoot);
  return { canvas, hud };
}

function createViewState(): ViewState {
  return {
    yaw: INTRO.yawStart,
    yawVel: 0,
    probe: null,
    dragging: false,
    introDone: false,
    introFinishedAt: 0,
    swayUntil: Infinity,
    fallClock: 0,
    fillAlpha: 0,
    scanPos: -1,
    hudAlpha: 0,
    pinReveal: 0,
    dirty: true,
    animating: true,
  };
}

function createScene(data: TerrainData, lang: string, labels: Labels): Omit<Scene, 'ngam' | 'shade'> {
  const grid = buildGrid(data);
  const landforms = findLandmarks(grid, data.place || DEFAULT_PLACE, lang);
  const pins = dropPinsNearLandforms(findPins(grid, weatherTargets(data, lang)), landforms, grid);
  return { lang, labels, grid, landforms, pins, ...buildSurface(grid) };
}

async function mount(root: HTMLElement, signal?: AbortSignal): Promise<void> {
  const lang = root.dataset.lang || DEFAULT_LANG;
  const labels = labelsFor(lang);
  const placeName = root.dataset.place || '';
  const hintIdle = root.dataset.hint || labels.hint;
  const { canvas, hud } = createDom(root, labels);
  root.classList.add('ridge-booting');

  const src = root.dataset.terrain;
  if (!src) throw new Error('ridge: data-terrain is missing');
  const data = await abortable(loadTerrain(src), signal);
  if (signal?.aborted) return;

  const base = createScene(data, lang, labels);
  const buf = createBuffers(base.grid.rows * base.grid.cols);
  const state = createViewState();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();
  const scene: Scene = { ...base, ...shadeSurface(base.grid, base.nh) };

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('ridge: 2d context unavailable');
  const viewport: Viewport = { cssW: 0, cssH: 0, dpr: 1 };
  const rc: RenderContext = { ctx, scene, buf, viewport, state };
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  let visible = true;

  const markDirty = () => {
    if (signal?.aborted) return;
    state.dirty = true;
    loop.wake();
  };

  const finishIntro = () => {
    if (state.introDone || signal?.aborted) return;
    completeIntro(state, buf, performance.now());
    root.classList.remove('ridge-booting');
    root.classList.add('ridge-ready');
    markDirty();
  };

  const syncHudText = () => {
    if (state.hudAlpha > SHOW_PLACE_AT) hud.place.textContent = placeName;
    if (state.pinReveal > SHOW_HINT_AT) hud.hint.textContent = hintIdle;
  };

  const advance = (now: number) => {
    const t = (now - start) / 1000;
    if (reduced) {
      finishIntro();
    } else if (!state.introDone) {
      stepIntro(state, t);
      if (t >= INTRO.done) finishIntro();
    } else {
      stepReveal(state, now);
      syncHudText();
    }
    if (state.introDone && !state.dragging && coast(state, now)) state.dirty = true;
  };

  const step = (now: number): boolean => {
    advance(now);
    if (!state.dirty) {
      state.animating = !state.introDone || isCameraMoving(state, now);
      return state.animating;
    }
    state.dirty = false;
    project(scene, buf, viewport, state);
    drawFrame(rc);
    state.animating = !state.introDone || state.pinReveal < 1 || isCameraMoving(state, now);
    return state.animating || state.dirty;
  };

  const loop = createFrameLoop(step, () => visible && !signal?.aborted);

  const probeAt = (x: number, y: number) => {
    project(scene, buf, viewport, state);
    const hit = nearestIndex(scene, buf, x, y);
    if (hit < 0) return;
    state.probe = hit;
    hud.probe.hidden = false;
    hud.probe.textContent = `${labels.probe} ${formatElev(scene.grid.elev[hit] ?? 0, lang)}`;
    hud.hint.textContent = hintIdle;
  };

  const resize = () => {
    if (fitCanvas(root, canvas, ctx, viewport, coarse)) markDirty();
  };

  const setVisible = (next: boolean) => {
    if (next === visible) return;
    visible = next;
    if (next) markDirty();
  };

  attachPointerInput(canvas, { state, finishIntro, markDirty, probeAt }, signal);
  watchVisibility(root, setVisible, signal);
  watchResize(root, resize, signal);
  signal?.addEventListener('abort', () => loop.stop(), { once: true });
  resize();
  markDirty();
}

function isAbortError(err: unknown): boolean {
  return typeof err === 'object' && err !== null && 'name' in err && err.name === 'AbortError';
}

/** Монтирует рельеф в элемент с data-terrain / data-lang / data-place / data-hint. */
export function mountRidge(el: HTMLElement, signal?: AbortSignal): Promise<void> {
  return mount(el, signal).catch((err: unknown) => {
    if (signal?.aborted || isAbortError(err)) return;
    console.error(err);
    el.classList.add('ridge-failed');
  });
}
