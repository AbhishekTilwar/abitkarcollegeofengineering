import { MANAGEMENT } from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';
import Card from '../ui/Card';

export default function Management() {
  return (
    <section className="section">
      <div className="container-wide">
        <FadeUp>
          <SectionHeader
            label="Leadership"
            title="Guided by Visionary Leaders"
            description="Experienced leadership committed to transforming rural education and building institutional excellence."
            align="center"
            className="mx-auto"
          />
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {MANAGEMENT.map((person, i) => (
            <FadeUp key={person.name} delay={i * 80}>
              <Card className="!p-0 overflow-hidden text-center h-full" hover>
                <div className="p-4 sm:p-5 bg-white border-b border-black/[0.06]">
                  <div className="aspect-[3/4] max-w-[220px] mx-auto rounded-xl overflow-hidden bg-cream border border-black/[0.06]">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-base sm:text-lg text-navy font-medium leading-snug">
                    {person.name}
                  </h3>
                  <p className="text-sm text-gold font-medium mt-2">{person.role}</p>
                </div>
              </Card>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
