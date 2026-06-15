import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';
import ScrollToTop from './ScrollToTop';
import BackToTop from './BackToTop';
import QuickActions from './QuickActions';
import useMobileScrollHide from '../../hooks/useMobileScrollHide';

export default function Layout() {
  const location = useLocation();
  const hideMobileChrome = useMobileScrollHide();

  return (
    <>
      <ScrollToTop />
      <ScrollProgress />
      <SiteHeader hideMobileChrome={hideMobileChrome} />
      <main className="min-h-screen pb-mobile-nav md:pb-0">
        <Outlet key={location.pathname} />
      </main>
      <Footer />
      <BackToTop />
      <QuickActions hideMobileChrome={hideMobileChrome} />
    </>
  );
}
