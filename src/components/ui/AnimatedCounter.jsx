import { useEffect, useRef } from 'react';

export default function AnimatedCounter({ end, suffix = '', prefix = '', duration = 1.8, className }) {
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      if (started.current) return;
      started.current = true;

      if (reduced) {
        el.textContent = `${prefix}${Number.isInteger(end) ? end : end.toFixed(1)}${suffix}`;
        return;
      }

      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / (duration * 1000), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = end * eased;
        el.textContent = `${prefix}${Number.isInteger(end) ? Math.round(val) : val.toFixed(1)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, suffix, prefix, duration]);

  return <span ref={ref} className={className}>0{suffix}</span>;
}
