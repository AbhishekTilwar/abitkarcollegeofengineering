import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';
import BackToTop from './BackToTop';
import QuickActions from './QuickActions';
import AdmissionBanner from './AdmissionBanner';

export default function Layout() {
  const location = useLocation();

  return (
    <>
      <ScrollProgress />
      <AdmissionBanner />
      <Navbar />
      <main className="min-h-screen pb-mobile-nav md:pb-0">
        <Outlet key={location.pathname} />
      </main>
      <Footer />
      <BackToTop />
      <QuickActions />
    </>
  );
}
