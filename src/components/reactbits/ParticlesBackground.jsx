import { useEffect, useRef } from 'react';

/**
 * Interactive Particles & Constellation Background for the Hero section.
 * Particles drift smoothly, connect when nearby, and gently react to the cursor.
 */
export default function ParticlesBackground({
  count = 55,
  particleColor = 'rgba(16, 185, 129, 0.55)',
  lineColor = 'rgba(16, 185, 129, 0.16)',
}) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = 0;
    let height = 0;
    let particles = [];

    const init = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: 1.3 + Math.random() * 1.6,
      }));
    };

    init();
    window.addEventListener('resize', init);

    let rafId;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!mq.matches) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Gentle cursor repulsion
          if (pointerRef.current.x !== null) {
            const dx = p.x - pointerRef.current.x;
            const dy = p.y - pointerRef.current.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < 110) {
              const force = (110 - dist) / 110;
              p.x += (dx / dist) * force * 1.4;
              p.y += (dy / dist) * force * 1.4;
            }
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = (1 - dist / 115) * 1.1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleLeave = () => {
      pointerRef.current = { x: null, y: null };
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', init);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [count, particleColor, lineColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-auto opacity-85"
    />
  );
}
