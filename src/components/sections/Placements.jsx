import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PLACEMENT_STATS, RECRUITERS } from '../../data/college';
import TextReveal from '../ui/TextReveal';
import AnimatedCounter from '../ui/AnimatedCounter';
import GlassCard from '../ui/GlassCard';

gsap.registerPlugin(ScrollTrigger);

export default function Placements() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.placement-stat', {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="placements" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-[150px]" />

      <div className="container-wide relative">
        <div className="text-center mb-16">
          <p className="label mb-4">Careers</p>
          <TextReveal as="h2" className="heading-lg text-gradient">
            Placement Excellence
          </TextReveal>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {PLACEMENT_STATS.map((stat, i) => (
            <GlassCard key={i} className="placement-stat text-center !p-8">
              <div className="text-4xl md:text-5xl font-heading font-bold text-gradient mb-2">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-white/50 text-sm">{stat.label}</p>
            </GlassCard>
          ))}
        </div>

        <div className="mb-8">
          <h3 className="font-heading text-lg font-semibold text-white text-center mb-8">Our Recruiting Partners</h3>
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...RECRUITERS, ...RECRUITERS].map((company, i) => (
                <span
                  key={i}
                  className="inline-flex items-center mx-8 px-6 py-3 rounded-full glass text-white/60 text-sm font-medium"
                >
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Internship Programs', desc: 'Structured internships with leading companies from 3rd year onwards.' },
            { title: 'Skill Development', desc: 'Dedicated training in aptitude, communication, and technical skills.' },
            { title: 'Career Guidance', desc: 'Personalized mentoring and career counseling for every student.' },
          ].map((item, i) => (
            <GlassCard key={i}>
              <h4 className="font-heading font-semibold text-white mb-2">{item.title}</h4>
              <p className="text-white/50 text-sm">{item.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
