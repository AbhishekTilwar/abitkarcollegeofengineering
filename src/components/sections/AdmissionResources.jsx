import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import { COLLEGE, ADMISSION_RESOURCES, IMAGES } from '../../data/college';
import FadeUp from '../ui/FadeUp';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function AdmissionResources() {
  return (
    <section className="section section-alt">
      <div className="container-wide">
        <div className="lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:gap-x-14 xl:gap-x-20 lg:items-center mb-14 sm:mb-16">
          {/* Copy + actions */}
          <div className="max-w-xl">
            <FadeUp>
              <p className="section-label mb-3">Admissions {COLLEGE.admissionYear}</p>
              <h2 className="section-title text-balance">
                Admission Open For 2025-26
              </h2>
              <p className="section-desc mt-4">
                First Year (FE) and Diploma admissions are now open at AA COEP. Download official forms,
                review required documents, and submit your admission enquiry.
              </p>
            </FadeUp>

            {/* Image — flows after intro on mobile, hidden here on desktop */}
            <FadeUp delay={60} className="mt-8 mb-2 lg:hidden">
              <figure className="w-full max-w-[380px] sm:max-w-[460px] mx-auto">
                <img
                  src={IMAGES.placementStudents}
                  alt="AA COEP students ready for engineering careers"
                  className="w-full h-auto object-contain"
                  loading="eager"
                />
              </figure>
            </FadeUp>

            <FadeUp delay={120}>
              <ul className="mt-6 lg:mt-8 space-y-1">
                {ADMISSION_RESOURCES.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 group py-2.5 rounded-lg hover:bg-white/80 transition-colors"
                    >
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-gold bg-gold/10 px-2 py-1 rounded shrink-0 mt-0.5">
                        {item.tag}
                      </span>
                      <span className="text-sm text-navy font-medium group-hover:text-navy-light leading-snug">
                        {item.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Button to="/admissions#enquiry" variant="primary" size="lg" className="w-full sm:w-auto">
                  Admission Enquiry
                </Button>
                <a
                  href={ADMISSION_RESOURCES[2].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline btn-lg w-full sm:w-auto inline-flex"
                >
                  <Download className="w-4 h-4" /> Application Form
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Image — desktop companion, same visual weight as copy block */}
          <FadeUp delay={80} className="hidden lg:block">
            <figure className="relative w-full flex justify-end items-center">
              <img
                src={IMAGES.placementStudents}
                alt="AA COEP students ready for engineering careers"
                className="w-full max-w-[580px] xl:max-w-[640px] h-auto object-contain object-center"
                loading="eager"
              />
            </figure>
          </FadeUp>
        </div>

        <FadeUp>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted mb-5 text-center">
            Official Admission Documents
          </h3>
        </FadeUp>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 max-w-4xl mx-auto">
          {ADMISSION_RESOURCES.map((item, i) => (
            <FadeUp key={item.title} delay={i * 50}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full group"
              >
                <Card className="h-full !p-5 sm:!p-6 flex flex-col" hover>
                  <span className="inline-block self-start text-[10px] font-semibold uppercase tracking-wider text-gold bg-gold/10 px-2.5 py-1 rounded mb-3">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-base sm:text-lg text-navy font-medium leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-muted text-sm mt-2 leading-relaxed flex-1">{item.description}</p>
                  <span className="link-arrow mt-4 text-sm">
                    View document
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Card>
              </a>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={200}>
          <p className="text-center text-sm text-muted mt-8">
            Need help?{' '}
            <Link to="/contact" className="text-navy-light font-medium hover:text-navy">
              Connect with us
            </Link>
            {' '}· {COLLEGE.phone[0]}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
