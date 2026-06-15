import * as Icons from 'lucide-react';
import { WHY_CHOOSE } from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';
import Card from '../ui/Card';

export default function WhyChoose() {
  return (
    <section className="section section-alt">
      <div className="container-wide">
        <FadeUp>
          <SectionHeader
            label="Why AA COEP"
            title="Where Excellence Meets Opportunity"
            description="Every pillar of our institution is designed to prepare students for leadership in engineering and industry."
            align="center"
            className="mx-auto"
          />
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {WHY_CHOOSE.map((item, i) => {
            const Icon = Icons[item.icon] || Icons.Star;
            return (
              <FadeUp key={item.title} delay={i * 50}>
                <Card className="h-full">
                  <div className="w-10 h-10 rounded-lg bg-cream border border-black/[0.08] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-navy-light" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-lg text-navy font-medium mb-2">{item.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{item.description}</p>
                </Card>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
