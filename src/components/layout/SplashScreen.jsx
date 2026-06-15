import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COLLEGE, IMAGES } from '../../data/college';
import CollegeLogo from '../ui/CollegeLogo';

const MIN_DURATION = 2400;
const EXIT_DURATION = 650;

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const start = Date.now();
    let rafId;

    const tick = () => {
      const elapsed = Date.now() - start;
      const target = Math.min(100, (elapsed / MIN_DURATION) * 100);
      setProgress((prev) => Math.max(prev, target));
      if (target < 100) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const logo = new Image();
    logo.src = IMAGES.logo;

    const ready = Promise.all([
      logo.decode().catch(() => {}),
      document.fonts?.ready ?? Promise.resolve(),
    ]);

    const finish = () => {
      const remaining = Math.max(0, MIN_DURATION - (Date.now() - start));
      window.setTimeout(() => setVisible(false), reducedMotion ? 0 : remaining);
    };

    ready.then(finish);
    const fallback = window.setTimeout(finish, reducedMotion ? 400 : 4500);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(fallback);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-navy safe-top safe-bottom overflow-hidden"
          initial={reducedMotion ? false : { opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -28 }}
          transition={{ duration: reducedMotion ? 0.2 : EXIT_DURATION / 1000, ease: [0.76, 0, 0.24, 1] }}
          aria-live="polite"
          aria-label="Loading AA COEP"
        >
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(88vw,400px)] aspect-square rounded-full bg-gold/[0.07] blur-3xl" />
            <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy to-navy-light/30" />
          </div>

          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" aria-hidden="true" />
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" aria-hidden="true" />

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-sm"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 p-2.5 rounded-full bg-white shadow-[0_12px_48px_rgba(212,175,55,0.18)]"
            >
              <CollegeLogo size={88} className="w-[5.5rem] h-[5.5rem]" />
            </motion.div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5 }}
              className="section-label text-gold mb-3"
            >
              {COLLEGE.approvals[0]}
            </motion.p>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.5 }}
              className="font-display text-[2rem] sm:text-4xl text-white font-medium tracking-tight leading-tight"
            >
              {COLLEGE.shortName}
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.5 }}
              className="text-white/60 text-sm sm:text-base mt-3 leading-relaxed text-balance"
            >
              {COLLEGE.tagline}
            </motion.p>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.62, duration: 0.45 }}
              className="text-[10px] uppercase tracking-[0.22em] text-white/35 mt-7"
            >
              {COLLEGE.location} · Est. {COLLEGE.established}
            </motion.p>
          </motion.div>

          <div className="absolute bottom-10 sm:bottom-12 inset-x-8 max-w-[220px] mx-auto w-full">
            <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gold rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
            <p className="text-[10px] text-center text-white/30 mt-2.5 tracking-widest uppercase">
              Loading
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
