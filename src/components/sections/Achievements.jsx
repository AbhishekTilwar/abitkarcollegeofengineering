import { ACHIEVEMENTS } from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';

export default function Achievements() {
  return (
    <section className="section">
      <div className="container-wide max-w-3xl mx-auto">
        <FadeUp>
          <SectionHeader
            label="Recognition"
            title="Achievements & Milestones"
            align="center"
            className="mx-auto"
          />
        </FadeUp>

        <div className="space-y-0">
          {ACHIEVEMENTS.map((item, i) => (
            <FadeUp key={item.title} delay={i * 60}>
              <div className="flex gap-5 sm:gap-8 py-6 border-b border-black/[0.08] last:border-0">
                <span className="text-sm font-semibold text-gold w-12 shrink-0">{item.year}</span>
                <div>
                  <h4 className="font-display text-lg text-navy font-medium">{item.title}</h4>
                  <p className="text-muted text-sm sm:text-base mt-1.5 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
