import { Link } from 'react-router-dom';
import { COLLEGE } from '../../data/college';

export default function AdmissionBanner({ hidden = false }) {
  return (
    <div
      className={`bg-navy text-white text-center border-b border-white/10 shrink-0 overflow-hidden transition-all duration-300 ease-out md:!max-h-none md:!opacity-100 md:!py-2 md:!pointer-events-auto ${
        hidden
          ? 'max-h-0 opacity-0 py-0 border-transparent pointer-events-none'
          : 'max-h-16 opacity-100 py-2 px-4 text-xs sm:text-sm'
      }`}
    >
      <Link to="/admissions" className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 hover:text-gold transition-colors">
        <span className="font-semibold text-gold">Admission Open For {COLLEGE.admissionYear}</span>
        <span className="hidden sm:inline text-white/40">|</span>
        <span className="text-white/80">FE & Diploma — Enquire today</span>
      </Link>
    </div>
  );
}
