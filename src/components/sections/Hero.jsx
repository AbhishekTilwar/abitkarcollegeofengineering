import { COLLEGE } from '../../data/college';
import Button from '../ui/Button';
import FadeUp from '../ui/FadeUp';

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://abitkarcollegeofengineering.com/wp-content/uploads/2024/12/IMG-20231231-WA0011.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-green-forest-3125-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/50" />
      </div>

      <div className="relative z-10 container-wide w-full pb-20 sm:pb-20 lg:pb-28 pt-32 sm:pt-40 lg:pt-44">
        <FadeUp>
          <p className="section-label text-gold mb-3 sm:mb-5">
            {COLLEGE.approvals[0]} · Est. {COLLEGE.established}
          </p>
        </FadeUp>

        <FadeUp delay={80}>
          <h1 className="font-display text-[2rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-medium text-white leading-[1.08] tracking-tight max-w-4xl text-balance">
            Building Engineers.
            <br />
            <span className="text-gold">Shaping the Future.</span>
          </h1>
        </FadeUp>

        <FadeUp delay={160}>
          <p className="mt-4 sm:mt-6 text-[0.9375rem] sm:text-lg text-white/80 max-w-xl leading-relaxed">
            Empowering rural talent through world-class engineering education on a {COLLEGE.campus.toLowerCase()} in the {COLLEGE.region}.
          </p>
        </FadeUp>

        <FadeUp delay={240}>
          <div className="mt-7 sm:mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button to="/admissions" variant="gold" size="lg" className="w-full sm:w-auto !rounded-xl">
              Admission Enquiry
            </Button>
            <Button to="/contact" variant="outline-light" size="lg" className="w-full sm:w-auto !rounded-xl">
              Connect
            </Button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
