import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function MagneticButton({ children, className, onClick, href, variant = 'primary' }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  const baseClass = clsx(
    'relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-colors duration-300 cursor-pointer',
    variant === 'primary' && 'bg-primary-600 hover:bg-primary-500 text-white shadow-lg shadow-primary-600/20',
    variant === 'outline' && 'border border-white/20 hover:border-white/40 text-white hover:bg-white/5',
    variant === 'accent' && 'bg-accent hover:bg-accent-light text-surface-950 font-semibold',
    className
  );

  const content = (
    <motion.span
      ref={ref}
      className={baseClass}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      onClick={onClick}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }
  return content;
}
