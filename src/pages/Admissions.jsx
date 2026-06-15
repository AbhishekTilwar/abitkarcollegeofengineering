import { useState, useEffect } from 'react';
import { ChevronDown, ArrowUpRight, Download } from 'lucide-react';
import SEO from '../components/SEO';
import { COLLEGE, ADMISSION_RESOURCES, ADMISSION_FAQ, REQUIRED_DOCUMENTS_FE, IMAGES } from '../data/college';
import SectionHeader from '../components/ui/SectionHeader';
import FadeUp from '../components/ui/FadeUp';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import AdmissionResources from '../components/sections/AdmissionResources';

const STEPS = [
  { step: '01', title: 'Download Application', desc: 'Get the FE application form and read the admission notice for 2025-26.' },
  { step: '02', title: 'Submit Documents', desc: 'Prepare documents as per the required checklist and submit to the admission office.' },
  { step: '03', title: 'Merit List', desc: 'Merit list published based on qualifying examination marks.' },
  { step: '04', title: 'Counseling', desc: 'Attend counseling for program and seat selection.' },
  { step: '05', title: 'Enrollment', desc: 'Complete fee payment and receive confirmation.' },
];

function FAQ({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-black/[0.08] rounded-xl bg-white overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full p-5 text-left min-h-[56px]"
      >
        <span className="font-medium text-ink text-sm sm:text-base pr-4">{q}</span>
        <ChevronDown className={`w-5 h-5 text-muted shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="px-5 pb-5 text-muted text-sm leading-relaxed">{a}</p>}
    </div>
  );
}

export default function Admissions() {
  useEffect(() => {
    if (window.location.hash === '#enquiry') {
      setTimeout(() => {
        document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, []);

  return (
    <>
      <SEO title="Admissions" path="/admissions" />

      <section className="relative bg-navy pt-[7.5rem] sm:pt-32 overflow-hidden">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center py-12 sm:py-16 lg:py-20">
            <div className="order-2 lg:order-1">
              <p className="section-label text-gold mb-3">Admissions {COLLEGE.admissionYear}</p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-white font-medium leading-tight">
                Admission Open For 2025-26
              </h1>
              <p className="text-white/70 mt-4 text-base sm:text-lg leading-relaxed max-w-lg">
                First Year Engineering and Diploma admissions are open. Download forms, check required documents, and submit your enquiry below.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <a
                  href={ADMISSION_RESOURCES[2].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold btn-lg w-full sm:w-auto inline-flex"
                >
                  <Download className="w-4 h-4" /> FE Application Form
                </a>
                <Button to="/contact" variant="outline-light" size="lg" className="w-full sm:w-auto">
                  Connect With Us
                </Button>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end items-end">
              <img
                src={IMAGES.placementStudents}
                alt="AA COEP students"
                className="w-full max-w-[380px] sm:max-w-[460px] lg:max-w-[540px] h-auto object-contain"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <AdmissionResources />

      <section className="section">
        <div className="container-wide">
          <FadeUp>
            <SectionHeader label="Process" title="How to Apply" />
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STEPS.map((s, i) => (
              <FadeUp key={s.step} delay={i * 40}>
                <Card className="!p-5 h-full">
                  <span className="text-gold text-sm font-semibold">{s.step}</span>
                  <h3 className="font-medium text-ink mt-2 text-sm">{s.title}</h3>
                  <p className="text-muted text-xs mt-2 leading-relaxed">{s.desc}</p>
                </Card>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container-wide grid lg:grid-cols-2 gap-10 lg:gap-16">
          <FadeUp>
            <SectionHeader label="Documents" title="Required Documents For FE 2025-26" />
            <Card>
              <ul className="space-y-3">
                {REQUIRED_DOCUMENTS_FE.map((doc) => (
                  <li key={doc} className="flex items-start gap-3 text-sm text-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                    {doc}
                  </li>
                ))}
              </ul>
              <a
                href={ADMISSION_RESOURCES[3].href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow mt-6 inline-flex text-sm"
              >
                Download official checklist
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Card>
          </FadeUp>

          <FadeUp delay={80}>
            <div id="enquiry">
            <SectionHeader label="Enquiry" title="Admission Enquiry Form" />
            <Card>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="First name" className="w-full min-h-[48px] px-4 rounded-lg bg-cream border border-black/[0.08] text-base focus:outline-none focus:border-navy-light/50" />
                  <input type="text" placeholder="Last name" className="w-full min-h-[48px] px-4 rounded-lg bg-cream border border-black/[0.08] text-base focus:outline-none focus:border-navy-light/50" />
                </div>
                <input type="email" placeholder="Email" className="w-full min-h-[48px] px-4 rounded-lg bg-cream border border-black/[0.08] text-base focus:outline-none focus:border-navy-light/50" />
                <input type="tel" placeholder="Phone" className="w-full min-h-[48px] px-4 rounded-lg bg-cream border border-black/[0.08] text-base focus:outline-none focus:border-navy-light/50" />
                <select className="w-full min-h-[48px] px-4 rounded-lg bg-cream border border-black/[0.08] text-base focus:outline-none">
                  <option value="">Select program</option>
                  <option>FE — B.Tech Computer Engineering</option>
                  <option>FE — B.Tech AI & Data Science</option>
                  <option>FE — B.Tech Mechanical</option>
                  <option>FE — B.Tech Civil</option>
                  <option>FE — B.Tech Electrical</option>
                  <option>Diploma Program</option>
                </select>
                <textarea rows={3} placeholder="Your enquiry" className="w-full px-4 py-3 rounded-lg bg-cream border border-black/[0.08] text-base focus:outline-none resize-none" />
                <Button type="submit" variant="primary" className="w-full">Submit Enquiry</Button>
              </form>
              <p className="text-xs text-muted text-center mt-4">
                Or call {COLLEGE.phone[0]} · {COLLEGE.officeHours}
              </p>
            </Card>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="section">
        <div className="container-wide max-w-3xl mx-auto">
          <FadeUp>
            <SectionHeader
              label="FAQ"
              title="Admission FAQ's For Year 2025-26"
              description="Quick answers below. For the complete official FAQ document, use the download link in the resources section."
              align="center"
              className="mx-auto"
            />
          </FadeUp>
          <div className="space-y-3">
            {ADMISSION_FAQ.map((item) => (
              <FadeUp key={item.q}>
                <FAQ q={item.q} a={item.a} />
              </FadeUp>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href={ADMISSION_RESOURCES[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex"
            >
              <Download className="w-4 h-4" /> Download Full FAQ PDF
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
