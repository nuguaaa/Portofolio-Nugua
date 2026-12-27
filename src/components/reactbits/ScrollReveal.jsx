'use client';

import { motion } from 'motion/react';

/**
 * Bi-directional scroll-triggered reveal animation.
 * Smoothly fades in when entering the viewport and fades out when scrolled past/below.
 */
export default function ScrollReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
