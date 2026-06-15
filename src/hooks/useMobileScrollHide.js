import { useEffect, useRef, useState } from 'react';
import { getLenis } from './useLenis';

const MOBILE_QUERY = '(max-width: 767px)';
const SCROLL_DELTA = 10;
const TOP_THRESHOLD = 48;

export default function useMobileScrollHide() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    lastY.current = window.scrollY;

    const update = (y) => {
      if (!mq.matches) {
        setHidden(false);
        lastY.current = y;
        return;
      }

      if (y <= TOP_THRESHOLD) {
        setHidden(false);
      } else if (y > lastY.current + SCROLL_DELTA) {
        setHidden(true);
      } else if (y < lastY.current - SCROLL_DELTA) {
        setHidden(false);
      }

      lastY.current = y;
    };

    const onWindowScroll = () => update(window.scrollY);
    const onMediaChange = () => {
      lastY.current = window.scrollY;
      update(window.scrollY);
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    mq.addEventListener('change', onMediaChange);

    const lenis = getLenis();
    const onLenisScroll = (e) => update(e.scroll);
    lenis?.on('scroll', onLenisScroll);

    return () => {
      window.removeEventListener('scroll', onWindowScroll);
      mq.removeEventListener('change', onMediaChange);
      lenis?.off('scroll', onLenisScroll);
    };
  }, []);

  return hidden;
}
