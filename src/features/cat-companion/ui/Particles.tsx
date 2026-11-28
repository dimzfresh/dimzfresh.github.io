import type { CSSProperties } from 'react';
import type { Particle } from '../model/useParticles';

type ParticleStyle = CSSProperties & Record<'--dx' | '--rot' | '--size', string>;

export function Particles({ particles }: { particles: Particle[] }) {
  return particles.map((p) => {
    const style: ParticleStyle = {
      left: p.x,
      top: p.y,
      color: p.color,
      '--dx': `${p.dx}px`,
      '--rot': `${p.rot}deg`,
      '--size': `${p.size}px`,
      animationDelay: `${p.delay}ms`,
    };
    return (
      <span key={p.id} className="particle" aria-hidden="true" style={style}>
        <svg viewBox="0 0 24 24">
          <path d={p.path} />
        </svg>
      </span>
    );
  });
}
