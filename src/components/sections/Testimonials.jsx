import { useState } from 'react';
import { TESTIMONIALS } from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';
import Card from '../ui/Card';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  return (
    <section className="section section-alt">
      <div className="container-wide max-w-4xl mx-auto">
        <FadeUp>
          <SectionHeader
            label="Testimonials"
            title="Voices from Our Community"
            align="center"
            className="mx-auto"
          />
        </FadeUp>

        <FadeUp delay={80}>
          <Card className="text-center !p-6 sm:!p-8">
            <blockquote className="font-display text-lg sm:text-2xl text-navy leading-relaxed italic">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-4 mt-7 sm:mt-8 pt-7 sm:pt-8 border-t border-black/[0.08]">
              <img
                src={current.image}
                alt={current.name}
                className="w-14 h-14 sm:w-12 sm:h-12 rounded-full object-cover ring-2 ring-gold/30"
                loading="lazy"
              />
              <div className="text-left">
                <p className="font-medium text-ink text-sm sm:text-base">{current.name}</p>
                <p className="text-muted text-sm">{current.role}</p>
              </div>
            </div>
          </Card>
        </FadeUp>

        <div className="flex justify-center gap-2 mt-6">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all min-w-[44px] min-h-[44px] flex items-center justify-center`}
              aria-label={`View testimonial ${i + 1}`}
            >
              <span className={`block rounded-full transition-all ${
                i === active ? 'w-6 h-2 bg-navy' : 'w-2 h-2 bg-black/20'
              }`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
