'use client';

import { useEffect, useRef } from 'react';

/**
 * Interactive Squares canvas background.
 * Listens on window pointermove so squares light up even behind cards and forms.
 */
export default function SquaresBackground({
  squareSize = 44,
  speed = 0.25,
  borderColor = 'rgba(56, 189, 248, 0.12)',
  hoverFillColor = 'rgba(56, 189, 248, 0.24)',
}) {
  const canvasRef = useRef(null);
  const gridOffset = useRef({ x: 0, y: 0 });
  const hoveredSquare = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const startX = Math.floor(gridOffset.current.x / squareSize) * squareSize;
      const startY = Math.floor(gridOffset.current.y / squareSize) * squareSize;

      for (let x = startX; x < canvas.width + squareSize; x += squareSize) {
        for (let y = startY; y < canvas.height + squareSize; y += squareSize) {
          const drawX = x - (gridOffset.current.x % squareSize);
          const drawY = y - (gridOffset.current.y % squareSize);

          if (
            hoveredSquare.current &&
            Math.floor((x - startX) / squareSize) === hoveredSquare.current.x &&
            Math.floor((y - startY) / squareSize) === hoveredSquare.current.y
          ) {
            ctx.fillStyle = hoverFillColor;
            ctx.fillRect(drawX, drawY, squareSize, squareSize);
          }

          ctx.strokeStyle = borderColor;
          ctx.lineWidth = 1;
          ctx.strokeRect(drawX, drawY, squareSize, squareSize);
        }
      }

      if (!mq.matches) {
        gridOffset.current.x = (gridOffset.current.x + speed) % squareSize;
        gridOffset.current.y = (gridOffset.current.y + speed) % squareSize;
      }

      rafId = requestAnimationFrame(draw);
    };

    const handleWindowMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        hoveredSquare.current = null;
        return;
      }
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const startX = Math.floor(gridOffset.current.x / squareSize) * squareSize;
      const startY = Math.floor(gridOffset.current.y / squareSize) * squareSize;
      const hx = Math.floor((mouseX + gridOffset.current.x - startX) / squareSize);
      const hy = Math.floor((mouseY + gridOffset.current.y - startY) / squareSize);
      hoveredSquare.current = { x: hx, y: hy };
    };

    window.addEventListener('mousemove', handleWindowMove);
    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleWindowMove);
      cancelAnimationFrame(rafId);
    };
  }, [squareSize, speed, borderColor, hoverFillColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
    />
  );
}
