import { useEffect, useRef } from 'react';

class Pixel {
  constructor(x, y, color, speed, delay) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.speed = speed;
    this.delay = delay;
    this.size = 0;
    this.maxSize = 3.2;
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
    } else if (this.size <= 0.4) {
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
    this.size = Math.max(0, this.size - 0.18);
  }

  draw(ctx) {
    if (this.size <= 0) return;
    const offset = (4 - this.size) * 0.5;
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x + offset, this.y + offset, this.size, this.size);
  }
}

/**
 * ReactBits-inspired PixelCard component.
 * Renders twinkling pixels on an HTML5 canvas that ripple outward on hover.
 */
export default function PixelCard({
  children,
  className = '',
  gap = 7,
  colors = ['#10b981', '#34d399', '#059669', '#6ee7b7'],
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pixelsRef = useRef([]);
  const rafRef = useRef(null);
  const hoveredRef = useRef(false);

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
          nextPixels.push(new Pixel(x, y, color, speed, dist * 0.85));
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
  }, [gap, colors]);

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let allIdle = true;
    for (const px of pixelsRef.current) {
      if (hoveredRef.current) {
        px.appear();
        allIdle = false;
      } else {
        px.disappear();
        if (!px.isIdle) allIdle = false;
      }
      px.draw(ctx);
    }

    if (!allIdle) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      rafRef.current = null;
    }
  };

  const triggerAnimation = (isHovering) => {
    hoveredRef.current = isHovering;
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(animate);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => triggerAnimation(true)}
      onMouseLeave={() => triggerAnimation(false)}
      className={`relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] transition-colors duration-150 hover:border-emerald-500/60 ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-35"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
