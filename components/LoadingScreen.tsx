'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 650;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVisible(false);
      }
    };

    rafId = requestAnimationFrame(tick);

    const safetyTimeout = setTimeout(() => {
      setVisible(false);
    }, 1200);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(safetyTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-luxury-black px-6"
          aria-label="Loading THARA TEX"
        >
          <div className="pointer-events-none absolute inset-0 bg-thara-radial opacity-40" />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            <div className="flex flex-col items-center gap-1.5 text-center">
              <span className="font-display text-2xl font-extrabold tracking-[0.3em] text-white sm:text-3xl">
                THARA TEX
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.4em] text-gold/80">
                200 GSM • 100% Pure Cotton
              </span>
            </div>

            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-dark-orange via-thara-orange to-gold transition-[width] duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
