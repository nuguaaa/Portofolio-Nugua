'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const LatticeLoader = dynamic(() => import('@/components/LatticeLoader'), { ssr: false });
const SlideCommit = dynamic(() => import('@/components/SlideCommit'), { ssr: false });

/**
 * Choreographed Splash Screen:
 * 1. Logo fades in
 * 2. Nugua.dev fades down below the logo
 * 3. LatticeLoader spins until 100% ready
 * 4. LatticeLoader disappears and is replaced by SlideCommit ("Geser untuk masuk")
 */
export default function SplashScreen({
  visible,
  ready,
  logoUrl,
  brand = 'Nugua',
  onEnter,
  lang = 'id',
}) {
  const [step, setStep] = useState(0); // 0: logo, 1: +name, 2: +loader, 3: +swipe

  useEffect(() => {
    if (!visible) return;
    setStep(0);
    const t1 = setTimeout(() => setStep(1), 350);
    const t2 = setTimeout(() => setStep(2), 700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [visible]);

  useEffect(() => {
    if (ready && step >= 2) {
      const t3 = setTimeout(() => setStep(3), 550);
      return () => clearTimeout(t3);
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
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#02050E] text-white px-6"
        >
          <div className="flex flex-col items-center gap-5">
            {/* 1. Logo Fade In */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-16 h-16 rounded-2xl border border-[#13203D] bg-[#050A18] p-2.5 shadow-2xl flex items-center justify-center"
            >
              <img src={logoUrl} alt={`${brand} logo`} className="w-full h-full object-contain" />
            </motion.div>

            {/* 2. Name Nugua.dev Fade Down */}
            <motion.p
              initial={{ opacity: 0, y: -14 }}
              animate={step >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-center"
            >
              {brand}
              <span className="text-sky-400">.dev</span>
            </motion.p>

            {/* 3. LatticeLoader -> disappears at 100%, replaced by 4. SlideCommit */}
            <div className="min-h-[64px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {step === 2 && (
                  <motion.div
                    key="splash-loader"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="flex justify-center"
                  >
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
                  </motion.div>
                )}

                {step >= 3 && (
                  <motion.div
                    key="splash-swipe"
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
                      holdMs={420}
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
