import { Link } from 'react-router-dom';
import { COLLEGE } from '../../data/college';

export default function AdmissionBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[51] bg-navy text-white text-center py-2.5 px-4 text-xs sm:text-sm border-b border-white/10 safe-top">
      <Link to="/admissions" className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 hover:text-gold transition-colors">
        <span className="font-semibold text-gold">Admission Open For {COLLEGE.admissionYear}</span>
        <span className="hidden sm:inline text-white/40">|</span>
        <span className="text-white/80">FE & Diploma — Enquire today</span>
      </Link>
    </div>
  );
}
