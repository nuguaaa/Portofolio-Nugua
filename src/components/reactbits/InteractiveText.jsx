import { useState } from 'react';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

/**
 * InteractiveText component: each word lifts, highlights, and can briefly
 * scramble on pointer hover for tactile typography.
 */
export default function InteractiveText({ text, className = '' }) {
  const words = text.split(' ');

  return (
    <span className={className} aria-label={text}>
      {words.map((word, idx) => (
        <InteractiveWord key={`${word}-${idx}`} word={word} />
      ))}
    </span>
  );
}

function InteractiveWord({ word }) {
  const [display, setDisplay] = useState(word);
  const [active, setActive] = useState(false);

  const handleEnter = () => {
    setActive(true);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let step = 0;
    const timer = setInterval(() => {
      setDisplay(
        word
          .split('')
          .map((ch, i) =>
            i < step ? word[i] : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          )
          .join('')
      );
      step += 1;
      if (step > word.length) {
        clearInterval(timer);
        setDisplay(word);
      }
    }, 26);
  };

  const handleLeave = () => {
    setActive(false);
    setDisplay(word);
  };

  return (
    <span
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`inline-block mr-[0.26em] last:mr-0 transition-all duration-150 cursor-default select-none ${
        active
          ? 'text-emerald-600 dark:text-emerald-400 -translate-y-0.5'
          : ''
      }`}
    >
      {display}
    </span>
  );
}
