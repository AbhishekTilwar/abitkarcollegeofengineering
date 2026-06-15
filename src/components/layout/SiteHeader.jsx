import { useEffect, useRef } from 'react';
import AdmissionBanner from './AdmissionBanner';
import Navbar from './Navbar';

export default function SiteHeader({ hideMobileChrome = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const setHeight = () => {
      document.documentElement.style.setProperty('--site-header-height', `${el.offsetHeight}px`);
    };

    setHeight();
    const observer = new ResizeObserver(setHeight);
    observer.observe(el);
    window.addEventListener('resize', setHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', setHeight);
    };
  }, []);

  return (
    <div ref={ref} className="fixed top-0 inset-x-0 z-50 safe-top">
      <AdmissionBanner hidden={hideMobileChrome} />
      <Navbar />
    </div>
  );
}
