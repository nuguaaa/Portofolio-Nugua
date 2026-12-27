import { useRef, useState } from 'react';

/**
 * ReactBits-inspired ReflectiveCard component.
 * Renders a 3D-tilting metallic/reflective surface with dynamic specular glare.
 */
export default function ReflectiveCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;
    setTransform(`perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`);
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={`relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700/80 bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-[#131b2b] dark:via-[#0f1623] dark:to-[#0b101b] transition-transform duration-150 ease-out shadow-sm hover:border-emerald-500/50 ${className}`}
    >
      {/* Metallic Specular Glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(520px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.22), rgba(16,185,129,0.08) 35%, transparent 65%)`,
        }}
      />
      {/* Subtle Brushed Metallic Bevel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/25 dark:ring-white/10"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
