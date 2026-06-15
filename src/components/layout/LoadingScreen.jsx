import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COLLEGE } from '../../data/college';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 400);
          return 100;
        }
        return p + Math.random() * 15 + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (done) {
      const t = setTimeout(onComplete, 600);
      return () => clearTimeout(t);
    }
  }, [done, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-surface-950"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl border border-primary-500/30 flex items-center justify-center">
              <span className="font-heading text-2xl font-bold text-primary-400">AA</span>
            </div>
            <h2 className="font-heading text-xl font-semibold text-white mb-1">{COLLEGE.shortName}</h2>
            <p className="text-sm text-white/40 mb-8">Loading Experience</p>
          </motion.div>

          <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <span className="mt-3 text-xs text-white/30 tabular-nums">{Math.min(Math.round(progress), 100)}%</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
