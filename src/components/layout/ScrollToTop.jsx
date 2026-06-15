import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToTop, scrollToElement } from '../../hooks/useLenis';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    scrollToTop(true);

    if (!hash) return undefined;

    const id = hash.slice(1);
    const timer = window.setTimeout(() => {
      scrollToElement(id);
    }, 120);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
