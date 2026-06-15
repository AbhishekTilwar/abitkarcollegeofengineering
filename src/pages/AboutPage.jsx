import { Link } from 'react-router-dom';
import { Eye, Download } from 'lucide-react';
import SEO from '../components/SEO';
import { COLLEGE, TIMELINE, IMAGES } from '../data/college';
import SectionHeader from '../components/ui/SectionHeader';
import FadeUp from '../components/ui/FadeUp';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Management from '../components/sections/Management';

export default function AboutPage() {
  return (
    <>
      <SEO title="About Us" description={`Learn about ${COLLEGE.name}`} path="/about" />

      <section className="relative min-h-[50vh] sm:min-h-[55vh] flex items-end bg-navy pt-[7.5rem] sm:pt-32">
        <img
          src={IMAGES.campusBanner}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-50 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/40" />
        <div className="container-wide relative pb-12 sm:pb-16 pt-28">
          <p className="section-label text-gold mb-3">About {COLLEGE.shortName}</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white font-medium leading-tight max-w-3xl">
            Building Engineers Who Build the Nation
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container-wide grid lg:grid-cols-2 gap-10 lg:gap-16">
          <FadeUp>
            <SectionHeader label="Our Mission" title="Education with Purpose" />
            <p className="text-muted leading-relaxed -mt-6">
              Established in {COLLEGE.established} by {COLLEGE.organization}, {COLLEGE.shortName} brings
              world-class engineering education to the {COLLEGE.region}.
            </p>
          </FadeUp>
          <FadeUp delay={80}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {COLLEGE.approvals.map((a) => (
                <Card key={a} className="text-center !p-5">
                  <span className="text-gold text-lg">✓</span>
                  <p className="text-sm font-medium text-ink mt-2">{a}</p>
                </Card>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-wide">
          <FadeUp>
            <SectionHeader label="Virtual Tour" title="Explore Our Campus" align="center" className="mx-auto" />
          </FadeUp>
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            {[
              { title: '360° Campus View', img: IMAGES.campusView360 },
              { title: 'Virtual Campus Tour', img: IMAGES.campusTour },
            ].map((item, i) => (
              <FadeUp key={item.title} delay={i * 60}>
                <Card className="!p-0 overflow-hidden" hover>
                  <div className="aspect-video overflow-hidden bg-cream">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex items-center justify-between">
                    <div>
                      <h3 className="font-display text-lg text-navy font-medium">{item.title}</h3>
                      <p className="text-muted text-sm mt-1">Immersive campus experience</p>
                    </div>
                    <Eye className="w-5 h-5 text-muted" />
                  </div>
                </Card>
              </FadeUp>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline"><Download className="w-4 h-4" /> Download Brochure</Button>
          </div>
        </div>
      </section>

      <Management />

      <section className="section">
        <div className="container-wide max-w-3xl mx-auto">
          <FadeUp>
            <SectionHeader label="Timeline" title="Our Journey" align="center" className="mx-auto" />
          </FadeUp>
          <div className="space-y-0">
            {TIMELINE.map((item, i) => (
              <FadeUp key={item.title} delay={i * 50}>
                <div className="flex gap-6 py-5 border-b border-black/[0.08] last:border-0">
                  <span className="text-sm font-semibold text-gold w-14 shrink-0">{item.year}</span>
                  <div>
                    <h4 className="font-display text-lg text-navy font-medium">{item.title}</h4>
                    <p className="text-muted text-sm mt-1">{item.description}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button to="/admissions" variant="primary">Apply for Admission</Button>
          </div>
        </div>
      </section>
    </>
  );
}
