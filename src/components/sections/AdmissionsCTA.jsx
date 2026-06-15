import { COLLEGE, IMAGES } from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';
import Button from '../ui/Button';

export default function AdmissionsCTA() {
  return (
    <section id="admissions-cta" className="section bg-navy overflow-hidden">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <FadeUp>
            <p className="section-label text-gold mb-3">
              Admissions {COLLEGE.admissionYear}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] text-white font-medium leading-tight">
              Admission Open For 2025-26
            </h2>
            <p className="text-white/70 mt-4 text-base sm:text-lg leading-relaxed max-w-lg">
              First Year Engineering and Diploma seats available. Submit your admission enquiry or connect with our admissions team.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Button to="/admissions#enquiry" variant="gold" size="lg" className="w-full sm:w-auto">
                Admission Enquiry
              </Button>
              <Button to="/contact" variant="outline-light" size="lg" className="w-full sm:w-auto">
                Connect
              </Button>
            </div>
          </FadeUp>

          <FadeUp delay={100}>
            <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={IMAGES.campusBanner}
                alt="AA COEP campus — admissions 2025-26"
                className="w-full aspect-[16/10] sm:aspect-[5/3] object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent pointer-events-none" />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
