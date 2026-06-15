import clsx from 'clsx';

export default function Card({ children, className, hover = true, padding = true }) {
  return (
    <div
      className={clsx(
        'card rounded-xl border border-black/[0.08] bg-card',
        padding && 'p-5 sm:p-8',
        hover && 'card-hover',
        className
      )}
    >
      {children}
    </div>
  );
}
