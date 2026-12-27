import { useEffect, useState } from 'react';

/**
 * ReactBits-inspired BlurText component.
 * Animates words smoothly from blurred to sharp, respecting prefers-reduced-motion.
 */
export default function BlurText({ text, className = '', delayStep = 45 }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const words = text.split(' ');

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block opacity-0 animate-blur-word mr-[0.26em] last:mr-0"
          style={{ animationDelay: `${idx * delayStep}ms` }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
