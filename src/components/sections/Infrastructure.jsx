import * as Icons from 'lucide-react';
import { INFRASTRUCTURE, IMAGES } from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';
import AnimatedCounter from '../ui/AnimatedCounter';
import Card from '../ui/Card';

const STATS = [
  { label: 'Acres', value: 100, suffix: '' },
  { label: 'Smart Classrooms', value: 25, suffix: '' },
  { label: 'Laboratories', value: 18, suffix: '' },
  { label: 'Campus Buses', value: 12, suffix: '' },
];

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="section">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-14 sm:mb-16">
          <FadeUp>
            <div className="aspect-[4/3] sm:aspect-[16/10] rounded-xl overflow-hidden">
              <img
                src={IMAGES.campusBanner}
                alt="AA COEP Campus"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </FadeUp>

          <FadeUp delay={100}>
            <SectionHeader
              label="Campus"
              title="World-Class Infrastructure"
              description="A 100-acre green campus with modern facilities designed for learning, research, and holistic development."
            />
            <div className="grid grid-cols-2 gap-4 -mt-4">
              {STATS.map((s) => (
                <div key={s.label} className="p-4 sm:p-5 rounded-lg bg-white border border-black/[0.08]">
                  <p className="font-display text-2xl sm:text-3xl text-navy font-medium">
                    <AnimatedCounter end={s.value} suffix={s.suffix} />
                    {s.value >= 10 && '+'}
                  </p>
                  <p className="text-xs sm:text-sm text-muted mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {INFRASTRUCTURE.map((item, i) => {
            const Icon = Icons[item.icon] || Icons.Building;
            return (
              <FadeUp key={item.name} delay={i * 30}>
                <Card className="!p-4 sm:!p-5" hover>
                  <Icon className="w-5 h-5 text-navy-light mb-3" strokeWidth={1.5} />
                  <h4 className="text-sm font-medium text-ink leading-snug">{item.name}</h4>
                </Card>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
