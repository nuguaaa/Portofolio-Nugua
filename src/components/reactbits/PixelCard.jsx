import { useEffect, useRef } from 'react';

class Pixel {
  constructor(x, y, color, speed, delay, maxSize = 2.4) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.speed = speed;
    this.delay = delay;
    this.size = 0;
    this.maxSize = maxSize;
    this.counter = 0;
    this.isReverse = false;
    this.isIdle = true;
  }

  appear() {
    this.isIdle = false;
    if (this.counter <= this.delay) {
      this.counter += 16;
      return;
    }
    if (this.size >= this.maxSize) {
      this.isReverse = true;
    } else if (this.size <= 0.3) {
      this.isReverse = false;
    }
    this.size += this.isReverse ? -this.speed : this.speed;
  }

  disappear() {
    this.counter = 0;
    if (this.size <= 0) {
      this.isIdle = true;
      return;
    }
    this.size = Math.max(0, this.size - 0.16);
  }

  draw(ctx, boost = 0) {
    const drawSize = Math.min(this.maxSize + boost, this.size + boost);
    if (drawSize <= 0) return;
    const offset = (3 - drawSize) * 0.5;
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x + offset, this.y + offset, drawSize, drawSize);
  }
}

/**
 * ReactBits-inspired PixelCard component with spotlight & clickPulse.
 */
export default function PixelCard({
  children,
  className = '',
  gap = 5,
  pixelSize = 2.2,
  colors = ['#f8fafc', '#cbd5e1', '#10b981', '#34d399'],
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pixelsRef = useRef([]);
  const rafRef = useRef(null);
  const hoveredRef = useRef(false);
  const pointerRef = useRef({ x: -999, y: -999 });
  const pulseRef = useRef({ active: false, x: 0, y: 0, radius: 0 });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const initPixels = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.floor(rect.width);
      const height = Math.floor(rect.height);
      canvas.width = width;
      canvas.height = height;

      const cx = width / 2;
      const cy = height / 2;
      const nextPixels = [];
      for (let x = 0; x < width; x += gap) {
        for (let y = 0; y < height; y += gap) {
          const dist = Math.hypot(x - cx, y - cy);
          const color = colors[Math.floor(Math.random() * colors.length)];
          const speed = 0.08 + Math.random() * 0.12;
          nextPixels.push(new Pixel(x, y, color, speed, dist * 0.65, pixelSize));
        }
      }
      pixelsRef.current = nextPixels;
    };

    initPixels();
    const ro = new ResizeObserver(initPixels);
    ro.observe(container);

    return () => {
      ro.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [gap, pixelSize, colors]);

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (pulseRef.current.active) {
      pulseRef.current.radius += 14;
      if (pulseRef.current.radius > Math.max(canvas.width, canvas.height) * 1.4) {
        pulseRef.current.active = false;
      }
    }

    let allIdle = true;
    for (const px of pixelsRef.current) {
      if (hoveredRef.current) {
        px.appear();
        allIdle = false;
      } else {
        px.disappear();
        if (!px.isIdle) allIdle = false;
      }

      let boost = 0;
      const pDist = Math.hypot(px.x - pointerRef.current.x, px.y - pointerRef.current.y);
      if (hoveredRef.current && pDist < 70) {
        boost = (1 - pDist / 70) * 1.4;
      }
      if (pulseRef.current.active) {
        const waveDist = Math.abs(
          Math.hypot(px.x - pulseRef.current.x, px.y - pulseRef.current.y) - pulseRef.current.radius
        );
        if (waveDist < 24) {
          boost = Math.max(boost, 1.8);
          allIdle = false;
        }
      }

      px.draw(ctx, boost);
    }

    if (!allIdle || pulseRef.current.active) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      rafRef.current = null;
    }
  };

  const ensureAnimate = () => {
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(animate);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        hoveredRef.current = true;
        ensureAnimate();
      }}
      onMouseMove={(e) => {
        const rect = containerRef.current.getBoundingClientRect();
        pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        pointerRef.current = { x: -999, y: -999 };
        ensureAnimate();
      }}
      onClick={(e) => {
        const rect = containerRef.current.getBoundingClientRect();
        pulseRef.current = {
          active: true,
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          radius: 0,
        };
        ensureAnimate();
      }}
      className={`relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] transition-colors duration-150 hover:border-emerald-500/60 ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
