import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BTECH_PROGRAMS, DIPLOMA_PROGRAMS } from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';
import Card from '../ui/Card';

function ProgramCard({ program, linkPrefix = '/departments' }) {
  return (
    <Card className="!p-0 overflow-hidden h-full flex flex-col rounded-2xl sm:rounded-xl" hover>
      <div className="aspect-[16/10] overflow-hidden bg-cream">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-lg text-navy font-medium">{program.title}</h3>
        <p className="text-muted text-sm mt-2 leading-relaxed flex-1">
          {program.careers.slice(0, 2).join(' · ')}
        </p>
        {program.slug && (
          <Link
            to={`${linkPrefix}/${program.slug}`}
            className="link-arrow mt-5"
          >
            Learn more <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </Card>
  );
}

export default function Courses() {
  return (
    <section id="programs" className="section section-alt">
      <div className="container-wide">
        <FadeUp>
          <SectionHeader
            label="Academics"
            title="Programs That Shape Futures"
            description="Rigorous, industry-aligned curricula across undergraduate and diploma pathways."
          />
        </FadeUp>

        <FadeUp delay={60}>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted mb-5">B.Tech Programs</h3>
        </FadeUp>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {BTECH_PROGRAMS.map((p, i) => (
            <FadeUp key={p.id} delay={i * 50}>
              <ProgramCard program={p} />
            </FadeUp>
          ))}
        </div>

        <FadeUp>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted mb-5">Diploma Programs</h3>
        </FadeUp>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {DIPLOMA_PROGRAMS.map((p, i) => (
            <FadeUp key={p.id} delay={i * 50}>
              <ProgramCard program={p} linkPrefix="#" />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
