import { ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import {
  PLACEMENT_STATS,
  RECRUITERS,
  CAREER_SERVICES,
  PLACEMENT_PROCESS,
  IMAGES,
} from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';
import AnimatedCounter from '../ui/AnimatedCounter';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function Careers() {
  return (
    <section id="careers" className="section section-navy">
      <div className="container-wide">
        <FadeUp>
          <SectionHeader
            label="Careers & Placements"
            title="Building Careers That Matter"
            description="Our Training & Placement cell partners with leading organizations to connect talent with opportunity — from internships to final placements."
            align="center"
            light
            className="mx-auto"
          />
        </FadeUp>

        {/* Placement highlight */}
        <FadeUp delay={80}>
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center mb-14 sm:mb-16 rounded-xl overflow-hidden border border-white/10 bg-white/5">
            <div className="aspect-[4/3] lg:aspect-auto lg:min-h-[280px] bg-white">
              <img
                src={IMAGES.placementStudents}
                alt="AA COEP placement ready students"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="section-label !mb-3">Industry Ready</p>
              <h3 className="font-display text-xl sm:text-2xl text-white font-medium leading-snug">
                Preparing graduates for leading companies across India
              </h3>
              <p className="text-white/60 text-sm sm:text-base mt-3 leading-relaxed">
                Our Training & Placement cell ensures every student is equipped with technical skills, professional confidence, and career guidance from day one.
              </p>
            </div>
          </div>
        </FadeUp>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14 sm:mb-16">
          {PLACEMENT_STATS.map((stat, i) => (
            <FadeUp key={stat.label} delay={i * 60}>
              <div className="text-center p-6 sm:p-8 rounded-xl bg-white/5 border border-white/10">
                <p className="font-display text-3xl sm:text-4xl lg:text-5xl text-gold font-medium tabular-nums">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-white/60 text-xs sm:text-sm mt-2">{stat.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Services */}
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 mb-14 sm:mb-16">
          {CAREER_SERVICES.map((service, i) => {
            const Icon = Icons[service.icon] || Icons.Briefcase;
            return (
              <FadeUp key={service.title} delay={i * 50}>
                <div className="flex gap-4 sm:gap-5 p-6 sm:p-8 rounded-xl bg-white/5 border border-white/10 h-full">
                  <div className="w-11 h-11 rounded-lg bg-gold/15 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-white font-medium">{service.title}</h3>
                    <p className="text-white/60 text-sm mt-2 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>

        {/* Placement process */}
        <FadeUp>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-gold mb-6 text-center">
            Placement Process
          </h3>
        </FadeUp>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14 sm:mb-16">
          {PLACEMENT_PROCESS.map((step, i) => (
            <FadeUp key={step.step} delay={i * 60}>
              <div className="p-5 sm:p-6 rounded-xl border border-white/10 bg-white/[0.03] h-full">
                <span className="text-gold text-sm font-semibold">{step.step}</span>
                <h4 className="font-display text-base text-white font-medium mt-2">{step.title}</h4>
                <p className="text-white/55 text-sm mt-2 leading-relaxed">{step.detail}</p>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Recruiters */}
        <FadeUp>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-gold mb-6 text-center">
            Recruiting Partners
          </h3>
        </FadeUp>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mb-12">
          {RECRUITERS.map((company, i) => (
            <FadeUp key={company} delay={i * 25}>
              <div className="flex items-center justify-center p-4 sm:p-5 rounded-lg bg-white text-navy text-sm font-semibold tracking-tight min-h-[56px]">
                {company}
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp>
          <div className="text-center">
            <Button to="/contact" variant="gold">
              Connect <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
