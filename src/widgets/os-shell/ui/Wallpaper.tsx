import { useEffect, useRef } from 'react';
import { asset } from '@/shared/config';
import { buildContours, isTerrain, type ContourPoint } from '@/shared/lib/contours';
import { useReducedMotion } from '@/shared/lib/hooks';
import './Wallpaper.css';

type Contours = { points: ContourPoint[]; lo: number; hi: number };

const MAX_PIXEL_RATIO = 2;
const MAP_SCALE = 1.25;
const PARALLAX_X = 14;
const PARALLAX_Y = 10;

const colorFor = (point: ContourPoint, { lo, hi }: Contours) => {
  const t = (point.e - lo) / (hi - lo);
  return point.major ? `rgba(232,98,44,${0.16 + t * 0.2})` : `rgba(243,239,231,${0.04 + t * 0.08})`;
};

function drawContours(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, contours: Contours) {
  const dpr = Math.min(MAX_PIXEL_RATIO, devicePixelRatio || 1);
  const w = innerWidth,
    h = innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const size = Math.max(w, h) * MAP_SCALE;
  let style = '';
  for (const point of contours.points) {
    const next = colorFor(point, contours);
    if (next !== style) {
      style = next;
      ctx.fillStyle = style;
    }
    const r = point.major ? 1.4 : 1;
    ctx.fillRect(w * 0.62 + point.x * size - r / 2, h * 0.5 + point.z * size - r / 2, r, r);
  }
}

async function loadContours(signal: AbortSignal): Promise<Contours> {
  const response = await fetch(asset('hero-terrain.json'), { signal });
  if (!response.ok) throw new Error(`hero-terrain.json: HTTP ${response.status}`);
  const data: unknown = await response.json();
  if (!isTerrain(data)) throw new Error('hero-terrain.json: unexpected format');
  return buildContours(data, { step: 60, majorEvery: 300, dot: 0.0035 });
}

export function Wallpaper() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const controller = new AbortController();
    let contours: Contours | null = null;
    let frame = 0;
    const redraw = () => {
      if (contours) drawContours(canvas, ctx, contours);
    };
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(redraw);
    };

    loadContours(controller.signal)
      .then((loaded) => {
        contours = loaded;
        redraw();
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) console.warn('Wallpaper:', error);
      });
    addEventListener('resize', onResize);
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (prefersReducedMotion) {
      canvas.style.transform = '';
      return;
    }
    const onPointerMove = (e: PointerEvent) => {
      const dx = (e.clientX / innerWidth - 0.5) * -PARALLAX_X;
      const dy = (e.clientY / innerHeight - 0.5) * -PARALLAX_Y;
      canvas.style.transform = `translate(${dx}px, ${dy}px) scale(1.03)`;
    };
    addEventListener('pointermove', onPointerMove);
    return () => removeEventListener('pointermove', onPointerMove);
  }, [prefersReducedMotion]);

  return (
    <div className="wallpaper" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
