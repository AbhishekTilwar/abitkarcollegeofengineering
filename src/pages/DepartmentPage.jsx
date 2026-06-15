import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import { DEPARTMENTS } from '../data/departments';
import SectionHeader from '../components/ui/SectionHeader';
import FadeUp from '../components/ui/FadeUp';
import Card from '../components/ui/Card';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import Button from '../components/ui/Button';

export default function DepartmentPage() {
  const { slug } = useParams();
  const dept = DEPARTMENTS[slug];

  if (!dept) {
    return (
      <div className="min-h-screen flex items-center justify-center section">
        <div className="text-center">
          <h1 className="section-title mb-4">Department Not Found</h1>
          <Link to="/" className="link-arrow">Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO title={dept.title} description={dept.overview} path={`/departments/${slug}`} />

      <section className="relative min-h-[45vh] flex items-end bg-navy pt-[7.5rem] sm:pt-32">
        <img src={dept.hero} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy to-navy/50" />
        <div className="container-wide relative pb-12 pt-28">
          <Link to="/#programs" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-5">
            <ArrowLeft className="w-4 h-4" /> All Programs
          </Link>
          <p className="section-label text-gold mb-3">Department</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white font-medium">{dept.title}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-10 mb-16">
            <FadeUp className="lg:col-span-2">
              <SectionHeader label="Overview" title="About the Department" />
              <p className="text-muted text-base sm:text-lg leading-relaxed -mt-6">{dept.overview}</p>
            </FadeUp>
            <FadeUp delay={80}>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Placement', value: dept.placements.rate, suffix: '%' },
                  { label: 'Companies', value: dept.placements.companies, suffix: '+' },
                  { label: 'Highest', value: dept.placements.highest, suffix: ' LPA' },
                  { label: 'Average', value: dept.placements.average, suffix: ' LPA' },
                ].map((s) => (
                  <Card key={s.label} className="!p-4 text-center">
                    <p className="font-display text-xl text-navy font-medium">
                      <AnimatedCounter end={s.value} suffix={s.suffix} />
                    </p>
                    <p className="text-xs text-muted mt-1">{s.label}</p>
                  </Card>
                ))}
              </div>
            </FadeUp>
          </div>

          <div className="grid md:grid-cols-2 gap-5 mb-14">
            <FadeUp><Card><h3 className="font-display text-lg text-navy font-medium mb-2">Vision</h3><p className="text-muted text-sm leading-relaxed">{dept.vision}</p></Card></FadeUp>
            <FadeUp delay={60}><Card><h3 className="font-display text-lg text-navy font-medium mb-2">Mission</h3><p className="text-muted text-sm leading-relaxed">{dept.mission}</p></Card></FadeUp>
          </div>

          <FadeUp>
            <SectionHeader label="Faculty" title="Our Educators" />
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
            {dept.faculty.map((f, i) => (
              <FadeUp key={f.name} delay={i * 40}>
                <Card className="!p-5">
                  <div className="w-10 h-10 rounded-full bg-cream border border-black/[0.08] flex items-center justify-center text-navy font-display font-medium mb-3">
                    {f.name.charAt(0)}
                  </div>
                  <h4 className="font-medium text-ink text-sm">{f.name}</h4>
                  <p className="text-gold text-xs mt-1">{f.designation}</p>
                  <p className="text-muted text-xs mt-1">{f.qualification}</p>
                </Card>
              </FadeUp>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-14">
            <FadeUp>
              <h3 className="font-display text-lg text-navy font-medium mb-4">Laboratories</h3>
              <ul className="space-y-2">
                {dept.labs.map((l) => (
                  <li key={l} className="p-4 rounded-lg bg-white border border-black/[0.08] text-sm text-muted">{l}</li>
                ))}
              </ul>
            </FadeUp>
            <FadeUp delay={60}>
              <h3 className="font-display text-lg text-navy font-medium mb-4">Industry Partners</h3>
              <div className="flex flex-wrap gap-2">
                {dept.collaborations.map((c) => (
                  <span key={c} className="px-3 py-2 rounded-lg bg-cream border border-black/[0.08] text-sm text-ink">{c}</span>
                ))}
              </div>
            </FadeUp>
          </div>

          <div className="text-center">
            <Button to="/admissions" variant="primary">Apply to {dept.title}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
