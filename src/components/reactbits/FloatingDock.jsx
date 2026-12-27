import { useRef, useState } from 'react';

/**
 * ReactBits-inspired FloatingDock component.
 * macOS-style magnification dock for quick section/action navigation.
 */
export default function FloatingDock({ items = [] }) {
  const [mouseX, setMouseX] = useState(null);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 hidden md:flex">
      <div
        onMouseMove={(e) => setMouseX(e.clientX)}
        onMouseLeave={() => setMouseX(null)}
        className="flex items-end gap-2 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md shadow-xl"
      >
        {items.map((item) => (
          <DockItem key={item.label} item={item} mouseX={mouseX} />
        ))}
      </div>
    </div>
  );
}

function DockItem({ item, mouseX }) {
  const ref = useRef(null);
  let size = 40;

  if (mouseX !== null && ref.current) {
    const rect = ref.current.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const dist = Math.abs(mouseX - center);
    if (dist < 110) {
      size = 40 + (1 - dist / 110) * 16;
    }
  }

  const Tag = 'a';
  return (
    <Tag
      ref={ref}
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noreferrer' : undefined}
      download={item.download ? item.download : undefined}
      aria-label={item.label}
      title={item.label}
      style={{ width: `${size}px`, height: `${size}px` }}
      className="group relative flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-[width,height,colors] duration-100"
    >
      {item.icon}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-slate-900 text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
        {item.label}
      </span>
    </Tag>
  );
}
