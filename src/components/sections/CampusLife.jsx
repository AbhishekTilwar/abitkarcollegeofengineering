import { useState } from 'react';
import { CAMPUS_LIFE } from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';

const CATEGORIES = ['All', ...new Set(CAMPUS_LIFE.map((i) => i.category))];

export default function CampusLife() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? CAMPUS_LIFE : CAMPUS_LIFE.filter((i) => i.category === filter);

  return (
    <section id="campus-life" className="section section-alt">
      <div className="container-wide">
        <FadeUp>
          <SectionHeader
            label="Campus Life"
            title="A Vibrant Community"
            description="Beyond academics — festivals, sports, clubs, and innovation that shape well-rounded engineers."
            align="center"
            className="mx-auto"
          />
        </FadeUp>

        <FadeUp delay={60}>
          <div className="mobile-chip-scroll mb-8 sm:mb-10 sm:gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2.5 min-h-[44px] rounded-full text-sm font-medium transition-colors ${
                  filter === cat
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-white text-muted border border-black/[0.08] hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map((item, i) => (
            <FadeUp key={`${item.title}-${i}`} delay={i * 40}>
              <article className="group rounded-2xl sm:rounded-xl overflow-hidden bg-white border border-black/[0.08] shadow-[var(--shadow-card)]">
                <div className="aspect-[4/3] overflow-hidden bg-cream">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gold">{item.category}</span>
                  <h4 className="font-display text-base sm:text-lg text-navy font-medium mt-1">{item.title}</h4>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
