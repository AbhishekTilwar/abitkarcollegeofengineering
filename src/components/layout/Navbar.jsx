import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { COLLEGE, BTECH_PROGRAMS } from '../../data/college';
import { scrollToElement } from '../../hooks/useLenis';
import Button from '../ui/Button';
import CollegeLogo from '../ui/CollegeLogo';

const NAV_ITEMS = [
  { label: 'About', href: '/about' },
  { label: 'Programs', href: '/#programs', hasMega: true },
  { label: 'Campus', href: '/#infrastructure' },
  { label: 'Careers', href: '/#careers' },
  { label: 'Life', href: '/#campus-life' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setProgramsOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollTo = (hash) => {
    if (isHome) {
      scrollToElement(hash);
    }
  };

  const navText = scrolled || !isHome || mobileOpen ? 'text-ink' : 'text-white';
  const navBg = scrolled || !isHome
    ? 'bg-white/95 backdrop-blur-md shadow-[var(--shadow-nav)]'
    : 'bg-transparent';

  return (
    <>
      <header className={clsx('fixed top-[34px] sm:top-[36px] left-0 right-0 z-50 transition-all duration-300', navBg)}>
        <div className="container-wide">
          <div className="flex items-center justify-between h-16 sm:h-[4.5rem]">
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <CollegeLogo className="w-9 h-9 sm:w-11 sm:h-11" size={44} />
              <div>
                <span className={clsx('font-display font-semibold text-base sm:text-lg leading-none block', navText)}>
                  {COLLEGE.shortName}
                </span>
                <span className={clsx(
                  'text-[10px] tracking-widest uppercase hidden sm:block',
                  scrolled || !isHome ? 'text-muted' : 'text-white/60'
                )}>
                  Engineering College
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                item.hasMega ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <button
                      className={clsx(
                        'flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                        navText,
                        scrolled || !isHome ? 'hover:bg-black/[0.04]' : 'hover:bg-white/10'
                      )}
                      onClick={() => isHome ? scrollTo('programs') : null}
                    >
                      {item.label}
                      <ChevronDown className={clsx('w-3.5 h-3.5 transition-transform', megaOpen && 'rotate-180')} />
                    </button>

                    {megaOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[520px]">
                        <div className="bg-white rounded-xl border border-black/[0.08] shadow-[var(--shadow-card-hover)] p-6">
                          <p className="section-label !mb-3">B.Tech Programs</p>
                          <div className="grid grid-cols-2 gap-1">
                            {BTECH_PROGRAMS.map((p) => (
                              <Link
                                key={p.slug}
                                to={`/departments/${p.slug}`}
                                className="px-3 py-2.5 rounded-lg text-sm text-ink hover:bg-cream transition-colors"
                              >
                                {p.title}
                              </Link>
                            ))}
                          </div>
                          <div className="divider my-4" />
                          <Link to="/#programs" onClick={() => scrollTo('programs')} className="link-arrow text-sm">
                            View all programs →
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href.startsWith('/#') ? '/' : item.href}
                    onClick={() => item.href.startsWith('/#') && scrollTo(item.href.slice(2))}
                    className={clsx(
                      'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                      navText,
                      scrolled || !isHome ? 'hover:bg-black/[0.04]' : 'hover:bg-white/10'
                    )}
                  >
                    {item.label}
                  </Link>
                )
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:block">
                <Button
                  to="/admissions"
                  variant={scrolled || !isHome ? 'primary' : 'gold'}
                  className="!min-h-[40px] !px-5 !py-2 text-sm"
                >
                  Admission Enquiry
                </Button>
              </div>
              <button
                className={clsx('lg:hidden p-2.5 -mr-1 rounded-lg', navText)}
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[55] lg:hidden top-[98px] sm:top-[100px]">
          <div className="absolute inset-0 bg-navy/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl flex flex-col safe-bottom">
            <div className="flex items-center justify-between px-5 h-14 border-b border-black/[0.08]">
              <span className="font-display font-semibold text-navy">{COLLEGE.shortName}</span>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-ink" aria-label="Close menu">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-4">
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="border-b border-black/[0.06] last:border-0">
                  {item.hasMega ? (
                    <>
                      <button
                        onClick={() => setProgramsOpen(!programsOpen)}
                        className="flex items-center justify-between w-full py-3.5 text-base font-medium text-ink min-h-[48px]"
                      >
                        {item.label}
                        <ChevronDown className={clsx('w-5 h-5 text-muted transition-transform', programsOpen && 'rotate-180')} />
                      </button>
                      {programsOpen && (
                        <div className="pb-4 pl-2 space-y-1">
                          {BTECH_PROGRAMS.map((p) => (
                            <Link
                              key={p.slug}
                              to={`/departments/${p.slug}`}
                              className="block py-2.5 text-muted hover:text-navy text-base"
                            >
                              {p.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.href.startsWith('/#') ? '/' : item.href}
                      onClick={() => item.href.startsWith('/#') && scrollTo(item.href.slice(2))}
                      className="block py-3.5 text-base font-medium text-ink min-h-[48px] flex items-center"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <Link to="/admissions" className="block py-3.5 text-base font-medium text-navy-light min-h-[48px] flex items-center">
                Admissions
              </Link>
              <Link to="/gallery" className="block py-3.5 text-base font-medium text-ink min-h-[48px] flex items-center">
                Gallery
              </Link>
            </nav>

            <div className="p-4 border-t border-black/[0.08] safe-bottom">
              <Button to="/admissions" variant="gold" className="w-full !rounded-xl">
                Admission Enquiry
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
