import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollToTop } from '../../hooks/useLenis';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => scrollToTop(false)}
      className="hidden sm:flex fixed bottom-24 md:bottom-6 right-6 z-40 w-11 h-11 items-center justify-center rounded-full bg-white border border-black/[0.08] text-navy shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow"
      aria-label="Back to top"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
