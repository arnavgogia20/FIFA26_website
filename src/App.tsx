import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './sections/Navbar';
import HeroSection from './sections/HeroSection';
import HostNationSection from './sections/HostNationSection';
import CTASection from './sections/CTASection';
import ContentSection from './sections/ContentSection';
import FooterSection from './sections/FooterSection';
import ParticleSystem from './components/ParticleSystem';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Global snap for pinned sections
    const setupGlobalSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value) => {
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    };

    // Delay snap setup to ensure all ScrollTriggers are created
    const snapTimeout = setTimeout(setupGlobalSnap, 500);

    return () => {
      clearTimeout(snapTimeout);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div ref={mainRef} className="relative bg-navy min-h-screen">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Particle System */}
      <ParticleSystem />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content */}
      <main className="relative">
        {/* Section 1: Hero */}
        <HeroSection className="z-10" />
        
        {/* Section 2: United States */}
        <HostNationSection
          nation="UNITED STATES"
          nationNumber="01"
          className="z-20"
        />
        
        {/* Section 3: Canada */}
        <HostNationSection
          nation="CANADA"
          nationNumber="02"
          className="z-30"
        />
        
        {/* Section 4: Mexico */}
        <HostNationSection
          nation="MEXICO"
          nationNumber="03"
          className="z-40"
        />
        
        {/* Section 5: CTA */}
        <CTASection className="z-50" />
        
        {/* Section 6: Content (Matches & Host Cities) */}
        <ContentSection className="z-60" />
        
        {/* Section 7: Footer */}
        <FooterSection className="z-70" />
      </main>
    </div>
  );
}

export default App;
