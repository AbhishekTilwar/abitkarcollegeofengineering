import clsx from 'clsx';
import { Link } from 'react-router-dom';

const variants = {
  primary: 'btn-primary',
  gold: 'btn-gold',
  outline: 'btn-outline',
  'outline-light': 'btn-outline-light',
};

export default function Button({
  children,
  variant = 'primary',
  size,
  className,
  href,
  to,
  ...props
}) {
  const classes = clsx(variants[variant], size === 'lg' && 'btn-lg', className);

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={props.type || 'button'} className={classes} {...props}>
      {children}
    </button>
  );
}
