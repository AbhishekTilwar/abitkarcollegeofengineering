import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TextReveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const words = el.querySelectorAll('.word');
    gsap.from(words, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.04,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
      },
    });
  }, [delay]);

  const text = typeof children === 'string' ? children : '';
  const wrapped = text.split(' ').map((word, i) => (
    <span key={i} className="word inline-block mr-[0.25em]">{word}</span>
  ));

  return (
    <Tag ref={ref} className={className}>
      {typeof children === 'string' ? wrapped : children}
    </Tag>
  );
}
