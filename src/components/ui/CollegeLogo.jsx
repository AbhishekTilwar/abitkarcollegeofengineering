import clsx from 'clsx';
import { IMAGES } from '../../data/college';

export default function CollegeLogo({ className, size = 40 }) {
  return (
    <img
      src={IMAGES.logo}
      alt="AA COEP — Shri Anandrao Abitkar College of Engineering"
      width={size}
      height={size}
      className={clsx('rounded-full object-contain bg-white shrink-0', className)}
      loading="eager"
    />
  );
}
