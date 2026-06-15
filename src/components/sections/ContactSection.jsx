import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { COLLEGE } from '../../data/college';
import SectionHeader from '../ui/SectionHeader';
import FadeUp from '../ui/FadeUp';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <FadeUp>
            <SectionHeader
              label="Contact"
              title="We'd Love to Hear From You"
              description="Questions about admissions, programs, or campus visits? Our team is here to help."
            />

            <ul className="space-y-5">
              {COLLEGE.phone.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-4 text-muted hover:text-navy transition-colors">
                    <span className="w-10 h-10 rounded-lg bg-cream border border-black/[0.08] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-navy-light" />
                    </span>
                    <span className="text-sm sm:text-base">{p}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${COLLEGE.email}`} className="flex items-center gap-4 text-muted hover:text-navy transition-colors">
                  <span className="w-10 h-10 rounded-lg bg-cream border border-black/[0.08] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-navy-light" />
                  </span>
                  <span className="text-sm sm:text-base break-all">{COLLEGE.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-4 text-muted">
                <span className="w-10 h-10 rounded-lg bg-cream border border-black/[0.08] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-navy-light" />
                </span>
                <span className="text-sm sm:text-base leading-relaxed">
                  {COLLEGE.address.line1}<br />
                  {COLLEGE.address.line2}<br />
                  {COLLEGE.address.line3}
                </span>
              </li>
            </ul>
          </FadeUp>

          <FadeUp delay={100}>
            <Card>
              <h3 className="font-display text-xl text-navy font-medium mb-6">Quick Inquiry</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full min-h-[48px] px-4 rounded-lg bg-cream border border-black/[0.08] text-ink placeholder:text-muted focus:outline-none focus:border-navy-light/50 text-base"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full min-h-[48px] px-4 rounded-lg bg-cream border border-black/[0.08] text-ink placeholder:text-muted focus:outline-none focus:border-navy-light/50 text-base"
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="w-full min-h-[48px] px-4 rounded-lg bg-cream border border-black/[0.08] text-ink placeholder:text-muted focus:outline-none focus:border-navy-light/50 text-base"
                />
                <textarea
                  rows={4}
                  placeholder="Your message"
                  className="w-full px-4 py-3 rounded-lg bg-cream border border-black/[0.08] text-ink placeholder:text-muted focus:outline-none focus:border-navy-light/50 resize-none text-base"
                />
                <Button type="submit" variant="primary" className="w-full">
                  Send Message
                </Button>
              </form>

              <a
                href={`https://wa.me/${COLLEGE.whatsapp}?text=${encodeURIComponent('Hello, I have an admission enquiry for AA COEP 2025-26.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 w-full min-h-[48px] rounded-lg border border-black/[0.12] text-navy font-medium text-sm hover:bg-cream transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Admission Enquiry via WhatsApp
              </a>
            </Card>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
