import clsx from 'clsx';

export default function GlassCard({ children, className, hover = true }) {
  return (
    <div
      className={clsx(
        'glass-card p-6 md:p-8 transition-all duration-500',
        hover && 'hover:bg-white/8 hover:border-white/20 hover:-translate-y-1',
        className
      )}
    >
      {children}
    </div>
  );
}
