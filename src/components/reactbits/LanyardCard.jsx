import { useEffect, useRef, useState } from 'react';
import { RotateCw, ShieldCheck } from 'lucide-react';

/**
 * Interactive Physics Lanyard ID Badge (ReactBits Lanyard-inspired).
 * Features #111111 woven strap, silver metal clasp/ring, glossy card finish,
 * gentle breeze sway, drag-to-swing physics, and click-to-flip.
 */
export default function LanyardCard({
  photoUrl,
  name,
  role,
  location,
  githubHandle,
  hintText = 'Try dragging • Click to flip',
}) {
  const [flipped, setFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pose, setPose] = useState({ x: 0, y: 0, angle: -1.5, tiltX: 0, tiltY: 0 });

  const stateRef = useRef({
    x: 0,
    y: -18,
    vx: 0,
    vy: 0,
    angle: -1.5,
    vAngle: 0,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    originX: 0,
    originY: 0,
    movedDistance: 0,
    t: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let rafId;
    const stiffness = 0.085;
    const damping = 0.88;

    const tick = () => {
      const s = stateRef.current;
      s.t += 0.025;

      if (!s.dragging) {
        // Subtle ambient breeze force
        const breezeX = Math.sin(s.t) * 0.14;
        const ax = -stiffness * s.x + breezeX;
        const ay = -stiffness * s.y;
        s.vx = (s.vx + ax) * damping;
        s.vy = (s.vy + ay) * damping;
        s.x += s.vx;
        s.y += s.vy;

        const targetAngle = Math.max(-24, Math.min(24, -s.x * 0.18 + s.vx * 0.85));
        const aAngle = (targetAngle - s.angle) * 0.12;
        s.vAngle = (s.vAngle + aAngle) * 0.86;
        s.angle += s.vAngle;
      }

      setPose({
        x: s.x,
        y: s.y,
        angle: s.angle,
        tiltX: Math.max(-14, Math.min(14, -s.y * 0.12)),
        tiltY: Math.max(-18, Math.min(18, s.x * 0.15)),
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const s = stateRef.current;
    s.dragging = true;
    s.dragStartX = e.clientX;
    s.dragStartY = e.clientY;
    s.originX = s.x;
    s.originY = s.y;
    s.movedDistance = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.dragStartX;
    const dy = e.clientY - s.dragStartY;
    s.movedDistance = Math.hypot(dx, dy);
    const nextX = Math.max(-115, Math.min(115, s.originX + dx));
    const nextY = Math.max(-60, Math.min(95, s.originY + dy));
    s.vx = nextX - s.x;
    s.vy = nextY - s.y;
    s.x = nextX;
    s.y = nextY;
    s.angle = Math.max(-25, Math.min(25, -s.x * 0.18));
  };

  const handlePointerUp = () => {
    const s = stateRef.current;
    s.dragging = false;
    setIsDragging(false);
    if (s.movedDistance < 6) {
      setFlipped((prev) => !prev);
    }
  };

  const endX = 140 + pose.x * 0.72;
  const endY = 74 + pose.y * 0.55;
  const ctrlX = 140 + pose.x * 0.25;
  const ctrlY = 38 + pose.y * 0.2;

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Top Anchor & #111111 Woven Strap + Silver Metal Clasp */}
      <div className="relative w-[280px] h-[78px] pointer-events-none z-20">
        <svg viewBox="0 0 280 80" className="w-full h-full overflow-visible">
          <circle cx="140" cy="6" r="5" fill="#111111" stroke="#cbd5e1" strokeWidth="2" />
          <path
            d={`M 140 8 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`}
            fill="none"
            stroke="#111111"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d={`M 140 8 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`}
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2"
            strokeDasharray="3 4"
          />
          {/* Silver Metal Clasp & Ring */}
          <rect
            x={endX - 12}
            y={endY - 7}
            width="24"
            height="14"
            rx="4"
            fill="#cbd5e1"
            stroke="#475569"
            strokeWidth="1.5"
          />
          <circle
            cx={endX}
            cy={endY + 9}
            r="6"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* Hanging 3D Glossy ID Badge */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${pose.angle}deg)`,
          transformOrigin: 'top center',
          perspective: '1000px',
          touchAction: 'none',
        }}
        className={`relative -mt-1 w-[268px] h-[364px] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          className="relative w-full h-full transition-transform duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${pose.tiltX}deg) rotateY(${
              (flipped ? 180 : 0) + pose.tiltY
            }deg)`,
          }}
        >
          {/* FRONT SIDE (Glossy White ReactBits Lanyard Style) */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-[22px] border border-slate-200 bg-white text-slate-900 p-4 shadow-2xl overflow-hidden flex flex-col justify-between"
          >
            {/* Glossy Specular Highlight */}
            <div
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                background: `radial-gradient(circle at ${50 + pose.x * 0.4}% ${
                  25 + pose.y * 0.4
                }%, rgba(255,255,255,0.9), rgba(16,185,129,0.08) 45%, transparent 70%)`,
              }}
            />

            {/* Slot & @handle */}
            <div className="relative z-10">
              <div className="mx-auto w-12 h-2.5 rounded-full bg-slate-200 border border-slate-300 mb-2.5" />
              <div className="flex items-center justify-between text-[11px] font-mono-code">
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  DEV PASS
                </span>
                <span className="text-slate-500 font-medium">@{githubHandle}</span>
              </div>
            </div>

            {/* Portrait Photo */}
            <div className="relative z-10 mx-auto w-40 h-44 rounded-xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
              <img
                src={photoUrl}
                alt={name}
                draggable={false}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Identity */}
            <div className="relative z-10 text-center space-y-0.5">
              <h3 className="font-display font-bold text-base tracking-tight text-slate-900">
                {name}
              </h3>
              <p className="text-xs font-semibold text-emerald-700">{role}</p>
              <p className="text-[11px] text-slate-500">{location}</p>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-2 border-t border-slate-200 text-[10px] font-mono-code text-slate-500">
              <span>#NUGUA-2026</span>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                <RotateCw className="w-3 h-3" />
                FLIP
              </span>
            </div>
          </div>

          {/* BACK SIDE */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className="absolute inset-0 rounded-[22px] border border-slate-700 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#090d16] text-white p-5 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="mx-auto w-12 h-2.5 rounded-full bg-slate-800 border border-slate-700 mb-4" />
              <p className="text-[11px] font-mono-code uppercase tracking-wider text-emerald-400 mb-1">
                Verified Profile
              </p>
              <h4 className="font-display font-bold text-base">{name}</h4>
              <p className="text-xs text-slate-400 mt-0.5">Telkom University • D3 RPLA</p>
            </div>

            <div className="space-y-2.5 text-xs border-y border-slate-800 py-4 font-mono-code">
              <div className="flex justify-between">
                <span className="text-slate-400">PRIMARY</span>
                <span className="text-emerald-300">Laravel • React</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">STYLING</span>
                <span className="text-slate-200">Tailwind CSS</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">DATABASE</span>
                <span className="text-slate-200">MySQL • MongoDB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">STATUS</span>
                <span className="text-emerald-400">OPEN TO WORK</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono-code text-slate-400">
              <span>BANDUNG, ID</span>
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <RotateCw className="w-3 h-3" />
                FRONT
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[11px] font-mono-code text-slate-500 dark:text-slate-400">
        {hintText}
      </p>
    </div>
  );
}
