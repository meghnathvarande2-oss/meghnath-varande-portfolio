import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
}

interface ParticleCanvasProps {
  theme: 'light' | 'dark';
}

/**
 * Full-viewport ambient particle layer matching the reference portfolio's
 * subtle drifting square particles in light and dark modes.
 */
export function ParticleCanvas({ theme }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const particles: Particle[] = [];
    const particleCount = 72;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() < 0.14 ? 4 + Math.random() * 3 : 1.5 + Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.1 - Math.random() * 0.28,
        alpha: 0.18 + Math.random() * 0.52,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = window.innerHeight + 10;
          p.x = Math.random() * window.innerWidth;
        }
        if (p.x < -10) p.x = window.innerWidth + 10;
        if (p.x > window.innerWidth + 10) p.x = -10;

        ctx.fillStyle =
          theme === 'dark'
            ? `rgba(214, 202, 184, ${p.alpha * 0.48})`
            : `rgba(255, 255, 255, ${p.alpha * 0.85})`;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <div className="canvas-container" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
