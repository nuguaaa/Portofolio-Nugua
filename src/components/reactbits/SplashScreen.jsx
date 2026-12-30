'use client';

import { AnimatePresence, motion } from 'motion/react';

/**
 * Sleek Midnight Navy Splash Screen displayed while initial assets preload.
 */
export default function SplashScreen({ visible, logoUrl, brand = 'Nugua' }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#02050E] text-white px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <div className="w-16 h-16 rounded-2xl border border-[#13203D] bg-[#050A18] p-2.5 shadow-2xl flex items-center justify-center">
              <img src={logoUrl} alt={`${brand} logo`} className="w-full h-full object-contain" />
            </div>

            <div className="text-center space-y-1">
              <p className="font-display font-bold text-2xl tracking-tight">
                {brand}
                <span className="text-sky-400">.dev</span>
              </p>
              <p className="font-mono-code text-xs text-slate-400 tracking-widest uppercase">
                Loading Workspace
              </p>
            </div>

            {/* Animated loading bar */}
            <div className="w-44 h-1 rounded-full bg-[#0A1128] overflow-hidden border border-[#13203D]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-blue-600"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
