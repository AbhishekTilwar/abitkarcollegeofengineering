import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import { COLLEGE } from '../data/college';
import SectionHeader from '../components/ui/SectionHeader';
import FadeUp from '../components/ui/FadeUp';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Contact() {
  return (
    <>
      <SEO title="Contact" path="/contact" />

      <section className="relative min-h-[40vh] flex items-end bg-navy pt-[7.5rem] sm:pt-32">
        <div className="absolute inset-0 bg-navy" />
        <div className="container-wide relative pb-12 pt-28">
          <p className="section-label text-gold mb-3">Contact</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white font-medium">Get in Touch</h1>
        </div>
      </section>

      <section className="section">
        <div className="container-wide grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-5">
            <FadeUp>
              <SectionHeader label="Reach Us" title="Contact Information" />
            </FadeUp>
            {[
              { icon: Phone, content: COLLEGE.phone.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block hover:text-navy">{p}</a>
              )) },
              { icon: Mail, content: <a href={`mailto:${COLLEGE.email}`} className="hover:text-navy break-all">{COLLEGE.email}</a> },
              { icon: MapPin, content: <span>{COLLEGE.address.line2}, {COLLEGE.address.line3}</span> },
            ].map(({ icon: Icon, content }, i) => (
              <FadeUp key={i} delay={i * 50}>
                <Card className="flex gap-4 !p-5">
                  <Icon className="w-5 h-5 text-gold shrink-0" />
                  <div className="text-sm text-muted">{content}</div>
                </Card>
              </FadeUp>
            ))}
            <FadeUp delay={150}>
              <a
                href={`https://wa.me/${COLLEGE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full min-h-[48px] rounded-lg bg-[#25D366] text-white font-medium text-sm"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </FadeUp>
          </div>

          <div className="lg:col-span-3">
            <FadeUp>
              <Card className="!p-0 overflow-hidden mb-6">
                <iframe
                  title="Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3826!2d74.2!3d16.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDE4JzAwLjAiTiA3NMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                  className="w-full h-64 sm:h-72 border-0"
                  loading="lazy"
                />
              </Card>
              <Card>
                <h3 className="font-display text-xl text-navy font-medium mb-5">Admission Inquiry</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <input type="text" placeholder="Full name" className="w-full min-h-[48px] px-4 rounded-lg bg-cream border border-black/[0.08] text-base focus:outline-none" />
                  <input type="email" placeholder="Email" className="w-full min-h-[48px] px-4 rounded-lg bg-cream border border-black/[0.08] text-base focus:outline-none" />
                  <textarea rows={4} placeholder="Message" className="w-full px-4 py-3 rounded-lg bg-cream border border-black/[0.08] text-base focus:outline-none resize-none" />
                  <Button type="submit" variant="primary" className="w-full">Send Inquiry</Button>
                </form>
              </Card>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
