'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const LatticeLoader = dynamic(() => import('@/components/LatticeLoader'), { ssr: false });
const SlideCommit = dynamic(() => import('@/components/SlideCommit'), { ssr: false });

const FLUID_EASE = [0.16, 1, 0.3, 1];
const CURTAIN_DELAYS = [0, 0.07, 0.14, 0.04];

/**
 * Choreographed Midnight Navy Splash Screen with staggered split-curtain slide-up exit.
 */
export default function SplashScreen({
  visible,
  ready,
  logoUrl,
  brand = 'Nugua',
  onEnter,
  lang = 'id',
}) {
  const [step, setStep] = useState(0);
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setStep(0);
    setLoaderDone(false);
    const t1 = setTimeout(() => setStep(1), 650);
    const t2 = setTimeout(() => setStep(2), 1350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [visible]);

  useEffect(() => {
    if (ready && step === 2) {
      const tDone = setTimeout(() => setLoaderDone(true), 1400);
      const tNext = setTimeout(() => setStep(3), 2000);
      return () => {
        clearTimeout(tDone);
        clearTimeout(tNext);
      };
    }
  }, [ready, step]);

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
          exit={{ opacity: 1 }}
          transition={{ duration: 0.95 }}
          className="fixed inset-0 z-[100] flex items-center justify-center text-white px-6 pointer-events-auto"
        >
          {/* 4 Split Curtain Panels that slide up with stagger on exit */}
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-4 pointer-events-none">
            {CURTAIN_DELAYS.map((d, idx) => (
              <motion.div
                key={idx}
                initial={{ y: '0%' }}
                exit={{ y: '-105%' }}
                transition={{ duration: 0.8, delay: d, ease: FLUID_EASE }}
                className="h-full w-full bg-[#02050E] border-r border-[#0A1128]/60 last:border-r-0"
              />
            ))}
          </div>

          {/* Foreground Content slides up & fades out first */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -56, scale: 0.95 }}
            transition={{ duration: 0.45, ease: FLUID_EASE }}
            className="relative z-10 flex flex-col items-center gap-5"
          >
            {/* 1. Logo Fade In */}
            <motion.div
              initial={{ opacity: 0, scale: 0.82, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, ease: FLUID_EASE }}
              className="w-16 h-16 rounded-2xl border border-[#13203D] bg-[#050A18] p-2.5 shadow-2xl flex items-center justify-center"
            >
              <img src={logoUrl} alt={`${brand} logo`} className="w-full h-full object-contain" />
            </motion.div>

            {/* 2. Name Nugua.dev Fade Down */}
            <motion.p
              initial={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
              animate={
                step >= 1
                  ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                  : { opacity: 0, y: -18, filter: 'blur(6px)' }
              }
              transition={{ duration: 0.85, ease: FLUID_EASE }}
              className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-center"
            >
              {brand}
              <span className="text-sky-400">.dev</span>
            </motion.p>

            {/* 3. LatticeLoader -> crossfades smoothly into 4. SlideCommit */}
            <div className="min-h-[64px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {step === 2 && (
                  <motion.div
                    key="splash-loader"
                    initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 0.92, filter: 'blur(6px)' }}
                    transition={{ duration: 0.6, ease: FLUID_EASE }}
                    className="flex justify-center"
                  >
                    <LatticeLoader
                      label={lang === 'id' ? 'Menyiapkan workspace' : lang === 'de' ? 'Workspace wird geladen' : 'Loading workspace'}
                      doneLabel={lang === 'id' ? 'Siap dalam' : lang === 'de' ? 'Bereit in' : 'Ready in'}
                      status={loaderDone ? 'done' : 'working'}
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
                  </motion.div>
                )}

                {step >= 3 && (
                  <motion.div
                    key="splash-swipe"
                    initial={{ opacity: 0, y: 14, scale: 0.92, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.7, ease: FLUID_EASE }}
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
                      holdMs={380}
                      onConfirm={async () => {}}
                      onDone={() => {
                        onEnter?.();
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
