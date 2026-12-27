'use client';

import { useEffect, useState } from 'react';

/**
 * Full-page ambient navy-blue silhouette glow that smoothly follows the pointer.
 */
export default function GlobalMouseGlow() {
  const [pos, setPos] = useState({ x: -999, y: -999 });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      style={{
        background: `radial-gradient(620px circle at ${pos.x}px ${pos.y}px, rgba(37, 99, 235, 0.14), rgba(56, 189, 248, 0.06) 38%, transparent 70%)`,
      }}
    />
  );
}
