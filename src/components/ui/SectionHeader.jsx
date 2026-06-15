import clsx from 'clsx';

export default function SectionHeader({
  label,
  title,
  description,
  align = 'left',
  light = false,
  className,
}) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center mx-auto',
  }[align];

  return (
    <div className={clsx('mb-10 sm:mb-14 max-w-3xl', alignClass, className)}>
      {label && <p className="section-label">{label}</p>}
      <h2 className={light ? 'section-title-light' : 'section-title'}>{title}</h2>
      {description && (
        <p className={clsx('section-desc mt-4', light && 'text-white/70', align === 'center' && 'mx-auto')}>
          {description}
        </p>
      )}
    </div>
  );
}
