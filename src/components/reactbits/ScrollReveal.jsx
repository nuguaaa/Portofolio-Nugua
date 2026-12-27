'use client';

import { motion } from 'motion/react';

/**
 * Smooth scroll-triggered entrance animation for sections.
 * Respects prefers-reduced-motion automatically via motion/react.
 */
export default function ScrollReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
