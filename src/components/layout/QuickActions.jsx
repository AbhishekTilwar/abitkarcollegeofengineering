import { Link } from 'react-router-dom';
import { MessageSquare, Phone } from 'lucide-react';
import { COLLEGE } from '../../data/college';

export default function QuickActions() {
  return (
    <>
      {/* Desktop — compact action strip */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-stretch rounded-xl overflow-hidden border border-black/[0.08] bg-white shadow-[var(--shadow-card-hover)]">
        <Link
          to="/admissions#enquiry"
          className="flex items-center gap-2 px-5 min-h-[48px] text-sm font-medium text-navy hover:bg-cream transition-colors border-r border-black/[0.08]"
        >
          <MessageSquare className="w-4 h-4 text-gold shrink-0" />
          Admission Enquiry
        </Link>
        <Link
          to="/contact"
          className="flex items-center gap-2 px-5 min-h-[48px] text-sm font-medium text-white bg-navy hover:bg-navy-light transition-colors"
        >
          <Phone className="w-4 h-4 shrink-0" />
          Connect
        </Link>
      </div>

      {/* Mobile — sticky bottom bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-black/[0.08] safe-bottom shadow-[0_-4px_24px_rgba(11,31,58,0.08)]">
        <div className="grid grid-cols-2 gap-2 p-3 max-w-lg mx-auto">
          <Link
            to="/admissions#enquiry"
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 min-h-[52px] px-3 rounded-lg border border-black/[0.1] bg-cream text-navy font-medium text-xs sm:text-sm text-center leading-tight"
          >
            <MessageSquare className="w-4 h-4 text-gold shrink-0" />
            <span>Admission Enquiry</span>
          </Link>
          <Link
            to="/contact"
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 min-h-[52px] px-3 rounded-lg bg-navy text-white font-medium text-xs sm:text-sm text-center leading-tight hover:bg-navy-light transition-colors"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Connect</span>
          </Link>
        </div>
        <p className="text-[10px] text-center text-muted pb-2 px-4 leading-snug">
          {COLLEGE.phone[0]} · {COLLEGE.officeHours}
        </p>
      </div>
    </>
  );
}
