import { COLLEGE, TIMELINE } from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';

const HIGHLIGHTS = [
  'Established in 2024',
  'Scenic Kolhapur Region',
  'Modern Infrastructure',
  'Smart Classrooms',
  'High-Speed WiFi Campus',
  'Research-Driven Learning',
  'Industry-Oriented Education',
  'Rural Empowerment Mission',
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <FadeUp>
            <SectionHeader
              label="About the College"
              title="A New Standard of Engineering Education"
              description={`Founded in ${COLLEGE.established}, ${COLLEGE.shortName} was established to bring Ivy League-caliber engineering education to rural Maharashtra — without compromising on access, rigor, or opportunity.`}
            />
            <p className="text-muted leading-relaxed -mt-6 sm:-mt-8">
              Under {COLLEGE.organization}, our {COLLEGE.campus.toLowerCase()} in Pal, Gargoti provides
              an environment where students develop technical excellence, leadership, and character.
            </p>
          </FadeUp>

          <FadeUp delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-start gap-3 p-4 rounded-lg bg-white border border-black/[0.08]">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                  <span className="text-sm text-ink font-medium">{item}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        <div className="mt-16 sm:mt-24">
          <FadeUp>
            <SectionHeader label="Our Journey" title="Milestones" align="center" className="mx-auto" />
          </FadeUp>

          <div className="max-w-3xl mx-auto mt-10 space-y-0">
            {TIMELINE.map((item, i) => (
              <FadeUp key={item.title} delay={i * 60}>
                <div className="flex gap-6 sm:gap-10 py-6 border-b border-black/[0.08] last:border-0">
                  <span className="text-sm font-semibold text-gold w-14 shrink-0 pt-0.5">{item.year}</span>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl text-navy font-medium">{item.title}</h3>
                    <p className="text-muted text-sm sm:text-base mt-1.5 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
