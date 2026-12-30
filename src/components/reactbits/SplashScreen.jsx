'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const LatticeLoader = dynamic(() => import('@/components/LatticeLoader'), { ssr: false });
const SlideCommit = dynamic(() => import('@/components/SlideCommit'), { ssr: false });
const StickerPeel = dynamic(() => import('@/components/StickerPeel'), { ssr: false });

const FLUID_EASE = [0.16, 1, 0.3, 1];

/**
 * Choreographed Midnight Navy Splash Screen with smooth fade-out.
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
          exit={{ opacity: 0, scale: 1.03, filter: 'blur(8px)' }}
          transition={{ duration: 0.85, ease: FLUID_EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#02050E] text-white px-6"
        >
          <div className="flex flex-col items-center gap-5">
            {/* 1. Logo as Interactive StickerPeel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.82, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, ease: FLUID_EASE }}
              className="relative w-[150px] h-[135px] flex items-center justify-center"
            >
              <StickerPeel
                imageSrc={logoUrl}
                width={105}
                finish="holo"
                peelBackHoverPct={30}
                peelBackActivePct={45}
                followPointer
                draggable
                intro
              />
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
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
