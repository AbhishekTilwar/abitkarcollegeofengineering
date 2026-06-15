import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, ChevronRight } from 'lucide-react';
import { NEWS } from '../../data/college';

function EventCountdown() {
  const target = new Date('2026-07-15T00:00:00');
  const [time, setTime] = useState({ days: 0, hours: 0, mins: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = target - new Date();
      if (diff <= 0) return;
      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex gap-3 text-center">
      {[
        { val: time.days, label: 'Days' },
        { val: time.hours, label: 'Hrs' },
        { val: time.mins, label: 'Min' },
      ].map((t) => (
        <div key={t.label} className="glass px-3 py-2 rounded-lg">
          <div className="text-lg font-heading font-bold text-primary-400 tabular-nums">{t.val}</div>
          <div className="text-[10px] text-white/40 uppercase">{t.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function NewsBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-[60] bg-primary-600/90 backdrop-blur-sm border-b border-primary-500/30"
    >
      <div className="container-wide px-4 py-2 flex items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-3 overflow-hidden">
          <Bell className="w-4 h-4 text-white shrink-0" />
          <span className="text-white font-medium shrink-0 hidden sm:inline">Admissions Open:</span>
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {NEWS.slice(0, 2).map((n) => (
              <span key={n.title} className="text-white/80 whitespace-nowrap flex items-center gap-1">
                {n.title} <ChevronRight className="w-3 h-3" />
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <EventCountdown />
          <button onClick={() => setDismissed(true)} className="text-white/60 hover:text-white text-xs">Dismiss</button>
        </div>
      </div>
    </motion.div>
  );
}
