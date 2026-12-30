'use client';

import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'motion/react';

const LatticeLoader = dynamic(() => import('@/components/LatticeLoader'), { ssr: false });
const SlideCommit = dynamic(() => import('@/components/SlideCommit'), { ssr: false });

/**
 * Interactive Midnight Navy Splash Screen built with official ReactBits
 * LatticeLoader and SlideCommit components.
 */
export default function SplashScreen({
  visible,
  ready,
  logoUrl,
  brand = 'Nugua',
  onEnter,
  lang = 'id',
}) {
  const slideLabel =
    lang === 'id' ? 'Geser untuk masuk' : lang === 'de' ? 'Zum Öffnen wischen' : 'Slide to enter';
  const doneLabel =
    lang === 'id' ? 'Selamat datang!' : lang === 'de' ? 'Willkommen!' : 'Welcome!';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#02050E] text-white px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-16 h-16 rounded-2xl border border-[#13203D] bg-[#050A18] p-2.5 shadow-2xl flex items-center justify-center">
              <img src={logoUrl} alt={`${brand} logo`} className="w-full h-full object-contain" />
            </div>

            <div className="text-center space-y-2">
              <p className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                {brand}
                <span className="text-sky-400">.dev</span>
              </p>
              <div className="flex justify-center">
                <LatticeLoader
                  label={lang === 'id' ? 'Menyiapkan workspace' : lang === 'de' ? 'Workspace wird geladen' : 'Loading workspace'}
                  doneLabel={lang === 'id' ? 'Siap dalam' : lang === 'de' ? 'Bereit in' : 'Ready in'}
                  status={ready ? 'done' : 'working'}
                  pattern="orbit"
                  grid={3}
                  shape="round"
                  color="#f8fafc"
                  doneColor="#38bdf8"
                  glow
                  glowColor="#38bdf8"
                  cellSize={6}
                  gap={3}
                  fontSize={13}
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: ready ? 1 : 0.45, y: 0 }}
              transition={{ duration: 0.35 }}
              className="pt-1"
            >
              <SlideCommit
                label={slideLabel}
                doneLabel={doneLabel}
                trackColor="#0A1128"
                handleColor="#38bdf8"
                successColor="#2563eb"
                width={260}
                height={52}
                radius={26}
                holdMs={450}
                disabled={!ready}
                onConfirm={async () => {}}
                onDone={() => {
                  onEnter?.();
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
