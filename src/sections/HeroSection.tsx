import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const athleteRef = useRef<HTMLDivElement>(null);
  const microLabelsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Background fade in
      tl.fromTo(
        bgRef.current,
        { opacity: 0, scale: 1.1 },
        { opacity: 1, scale: 1, duration: 1.2 }
      );

      // Headline lines stagger in
      const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
      if (headlineLines) {
        tl.fromTo(
          headlineLines,
          { y: '-40vh', opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 },
          '-=0.8'
        );
      }

      // Athlete rises up
      tl.fromTo(
        athleteRef.current,
        { y: '60vh', scale: 0.92, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.9 },
        '-=0.7'
      );

      // Micro labels fade in
      const labels = microLabelsRef.current?.querySelectorAll('.micro-item');
      if (labels) {
        tl.fromTo(
          labels,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.06 },
          '-=0.4'
        );
      }

      // CTA button
      tl.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        '-=0.3'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([headlineRef.current, athleteRef.current, microLabelsRef.current, ctaRef.current], {
              opacity: 1,
              y: 0,
              scale: 1,
            });
          },
        },
      });

      // EXIT phase (70% - 100%)
      // Headline exits upward
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-28vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Athlete exits downward with scale
      scrollTl.fromTo(
        athleteRef.current,
        { y: 0, scale: 1, opacity: 1 },
        { y: '22vh', scale: 0.96, opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Background scales up
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1 },
        { scale: 1.06, ease: 'none' },
        0.7
      );

      // CTA exits
      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.8
      );

      // Micro labels fade
      scrollTl.fromTo(
        microLabelsRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.85
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full h-screen overflow-hidden ${className}`}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img
          src="/hero_stadium.jpg"
          alt="Stadium"
          className="w-full h-full object-cover"
        />
        {/* Vignette Overlay */}
        <div className="absolute inset-0 vignette-overlay" />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-navy/40" />
      </div>

      {/* Light Beams Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="light-beam left-1/4" style={{ animationDelay: '0s' }} />
        <div className="light-beam left-1/2" style={{ animationDelay: '1.3s' }} />
        <div className="light-beam left-3/4" style={{ animationDelay: '2.6s' }} />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4">
        {/* Headline */}
        <div
          ref={headlineRef}
          className="absolute top-[18vh] left-1/2 -translate-x-1/2 text-center z-[6]"
        >
          <h1 className="heading-display text-text-primary">
            <span className="headline-line block text-[clamp(48px,8vw,120px)]">
              FIFA WORLD
            </span>
            <span className="headline-line block text-[clamp(48px,8vw,120px)] text-gradient-green glow-green">
              CUP 2026
            </span>
          </h1>
          <p className="mt-4 text-text-secondary text-lg md:text-xl max-w-md mx-auto">
            The biggest tournament. Three nations. One stage.
          </p>
        </div>

        {/* Athlete Silhouette */}
        <div
          ref={athleteRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[7] pointer-events-none"
          style={{ marginTop: '8vh' }}
        >
          <img
            src="/athlete_hero.png"
            alt="Football Player"
            className="h-[78vh] w-auto object-contain drop-shadow-2xl"
            style={{
              filter: 'drop-shadow(0 0 30px rgba(0, 255, 133, 0.2))',
            }}
          />
        </div>

        {/* CTA Button */}
        <div
          ref={ctaRef}
          className="absolute top-[78vh] left-1/2 -translate-x-1/2 z-[8]"
        >
          <a
            href="#matches"
            className="btn-primary inline-flex items-center gap-2 group"
          >
            Explore the Tournament
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Micro Labels */}
        <div
          ref={microLabelsRef}
          className="absolute bottom-[8vh] left-0 right-0 px-[4vw] flex justify-between items-end z-[6]"
        >
          <span className="micro-item micro-label text-text-secondary">
            UNITED STATES • CANADA • MEXICO
          </span>
          <span className="micro-item micro-label text-text-secondary">
            JUNE 11 – JULY 19, 2026
          </span>
        </div>
      </div>
    </section>
  );
}
