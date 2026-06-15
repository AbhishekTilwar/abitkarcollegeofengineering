import SEO from '../components/SEO';
import Hero from '../components/sections/Hero';
import AdmissionResources from '../components/sections/AdmissionResources';
import About from '../components/sections/About';
import WhyChoose from '../components/sections/WhyChoose';
import Management from '../components/sections/Management';
import Courses from '../components/sections/Courses';
import Infrastructure from '../components/sections/Infrastructure';
import Careers from '../components/sections/Careers';
import CampusLife from '../components/sections/CampusLife';
import Achievements from '../components/sections/Achievements';
import Testimonials from '../components/sections/Testimonials';
import AdmissionsCTA from '../components/sections/AdmissionsCTA';
import ContactSection from '../components/sections/ContactSection';

export default function Home() {
  return (
    <>
      <SEO />
      <Hero />
      <AdmissionResources />
      <About />
      <WhyChoose />
      <Management />
      <Courses />
      <Infrastructure />
      <Careers />
      <CampusLife />
      <Achievements />
      <Testimonials />
      <AdmissionsCTA />
      <ContactSection />
    </>
  );
}
