import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { COLLEGE, BTECH_PROGRAMS } from '../../data/college';
import Button from '../ui/Button';
import CollegeLogo from '../ui/CollegeLogo';

const QUICK_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Careers', href: '/#careers' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-wide section !py-12 sm:!py-16 lg:!py-20 pb-mobile-nav md:pb-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <CollegeLogo className="w-12 h-12" size={48} />
              <div>
                <span className="font-display font-semibold text-lg block">{COLLEGE.shortName}</span>
                <span className="text-[10px] tracking-widest uppercase text-white/50">Engineering College</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              {COLLEGE.tagline}. AICTE-approved institution on a 100-acre campus in Pal, Gargoti, Maharashtra.
            </p>
            <Button to="/admissions" variant="gold" className="!text-sm">
              Admission Enquiry
            </Button>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="text-sm text-white/60 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">Departments</h4>
            <ul className="space-y-2.5">
              {BTECH_PROGRAMS.map((p) => (
                <li key={p.slug}>
                  <Link to={`/departments/${p.slug}`} className="text-sm text-white/60 hover:text-white transition-colors">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-white/60">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  {COLLEGE.phone.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block hover:text-white">{p}</a>
                  ))}
                </div>
              </li>
              <li className="flex gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <a href={`mailto:${COLLEGE.email}`} className="hover:text-white break-all">{COLLEGE.email}</a>
              </li>
              <li className="flex gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{COLLEGE.address.line2}, {COLLEGE.address.line3}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider !bg-white/10 mt-12 mb-6" />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} {COLLEGE.name}. All rights reserved.</p>
          <p>{COLLEGE.organization} · {COLLEGE.approvals.join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
}
