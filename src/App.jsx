import { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useLenis } from './hooks/useLenis';
import Layout from './components/layout/Layout';
import SplashScreen from './components/layout/SplashScreen';

const SPLASH_KEY = 'aacoep-splash-done';

const Home = lazy(() => import('./pages/Home'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const Admissions = lazy(() => import('./pages/Admissions'));
const Contact = lazy(() => import('./pages/Contact'));
const Gallery = lazy(() => import('./pages/Gallery'));
const DepartmentPage = lazy(() => import('./pages/DepartmentPage'));

function PageSkeleton() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="skeleton h-[60vh] rounded-none" />
      <div className="container-wide py-16 space-y-6">
        <div className="skeleton h-8 w-48" />
        <div className="skeleton h-12 w-full max-w-lg" />
        <div className="skeleton h-4 w-full max-w-xl" />
        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          <div className="skeleton h-40" />
          <div className="skeleton h-40" />
          <div className="skeleton h-40" />
        </div>
      </div>
    </div>
  );
}

function AppContent() {
  useLenis();

  return (
    <BrowserRouter>
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="admissions" element={<Admissions />} />
            <Route path="contact" element={<Contact />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="departments/:slug" element={<DepartmentPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(
    () => sessionStorage.getItem(SPLASH_KEY) !== '1',
  );

  const handleSplashComplete = () => {
    sessionStorage.setItem(SPLASH_KEY, '1');
    setShowSplash(false);
  };

  return (
    <HelmetProvider>
      <div className={showSplash ? 'invisible' : undefined} aria-hidden={showSplash}>
        <AppContent />
      </div>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
    </HelmetProvider>
  );
}
