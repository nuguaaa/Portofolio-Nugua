/**
 * ReactBits-inspired LogoLoop component.
 * Smooth infinite horizontal marquee with pause-on-hover and edge fade masks.
 */
export default function LogoLoop({ items = [] }) {
  const doubled = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden py-3 group">
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-slate-50 dark:from-[#0B0F17] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-slate-50 dark:from-[#0B0F17] to-transparent"
      />

      <div className="flex w-max gap-3 animate-marquee group-hover:[animation-play-state:paused]">
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="font-mono-code text-xs px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-200 whitespace-nowrap shadow-xs"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
