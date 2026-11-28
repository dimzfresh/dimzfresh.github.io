import { useCallback, useEffect, useRef, useState } from 'react';
import type { Point } from '../lib/geometry';
import { between, pick } from '../lib/random';
import { PARTICLE_LIFE_MS, PARTICLE_STAGGER_MS } from './timings';

const SHAPES = {
  heart: 'M12 21C3 15 2 9 5.5 6c2.4-2 5.3-1 6.5 1.2C13.2 5 16.1 4 18.5 6 22 9 21 15 12 21z',
  spark: 'M12 1c1 6 5 10 11 11-6 1-10 5-11 11-1-6-5-10-11-11 6-1 10-5 11-11z',
  star: 'M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z',
};
const COLORS = ['#F08FB0', '#6366F1', '#F2A33A', '#2FB8A4', '#A89CF0', '#F6C768'] as const;

export type ParticleShape = keyof typeof SHAPES;
export type ParticleMix = readonly [ParticleShape, ...ParticleShape[]];
export type Particle = Point & {
  id: number;
  path: string;
  color: string;
  dx: number;
  rot: number;
  size: number;
  delay: number;
};

export function useParticles(prefersReducedMotion: boolean) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const nextId = useRef(0);
  const cleanupTimers = useRef(new Set<number>());

  useEffect(() => {
    const timers = cleanupTimers.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const burst = useCallback(
    (at: Point, mix: ParticleMix, count: number) => {
      if (prefersReducedMotion) return;
      const fresh = Array.from({ length: count }, (_, i): Particle => ({
        id: nextId.current++,
        x: at.x,
        y: at.y,
        path: SHAPES[pick(mix)],
        color: pick(COLORS),
        dx: between(-70, 70),
        rot: between(-30, 30),
        size: between(14, 26),
        delay: i * PARTICLE_STAGGER_MS,
      }));
      setParticles((current) => [...current, ...fresh]);
      const freshIds = new Set(fresh.map((p) => p.id));
      const timerId = window.setTimeout(
        () => {
          cleanupTimers.current.delete(timerId);
          setParticles((current) => current.filter((p) => !freshIds.has(p.id)));
        },
        PARTICLE_LIFE_MS + count * PARTICLE_STAGGER_MS,
      );
      cleanupTimers.current.add(timerId);
    },
    [prefersReducedMotion],
  );

  return { particles, burst };
}
