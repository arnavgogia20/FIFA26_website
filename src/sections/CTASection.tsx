import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CTASectionProps {
  className?: string;
}

export default function CTASection({ className = '' }: CTASectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      // Globe enters from previous rotation
      scrollTl.fromTo(
        globeRef.current,
        { scale: 1.18, rotateY: 160, opacity: 0.35 },
        { scale: 1, rotateY: 200, opacity: 1, ease: 'power2.out' },
        0
      );

      // Headline rises up
      scrollTl.fromTo(
        headlineRef.current,
        { y: '16vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.12
      );

      // CTAs rise up with stagger
      const ctaBtns = ctaRef.current?.querySelectorAll('.cta-btn');
      if (ctaBtns && ctaBtns.length > 0) {
        scrollTl.fromTo(
          ctaBtns,
          { y: '10vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'power2.out' },
          0.18
        );
      }

      // Labels fade in
      const microItems = labelsRef.current?.querySelectorAll('.micro-item');
      if (microItems && microItems.length > 0) {
        scrollTl.fromTo(
          microItems,
          { y: -10, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
          0.22
        );
      }

      // SETTLE (30% - 70%): Globe continues rotating
      scrollTl.to(
        globeRef.current,
        { rotateY: 230, ease: 'none' },
        0.3
      );

      // EXIT (70% - 100%)
      // Headline + CTAs exit upward
      scrollTl.fromTo(
        [headlineRef.current, ctaRef.current],
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0.2, ease: 'power2.in' },
        0.7
      );

      // Globe shrinks and fades
      scrollTl.fromTo(
        globeRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.35, opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Content preview fades in
      scrollTl.fromTo(
        previewRef.current,
        { opacity: 0 },
        { opacity: 0.25, ease: 'power2.out' },
        0.85
      );

      // Final fade out
      scrollTl.to(
        [headlineRef.current, ctaRef.current],
        { opacity: 0, ease: 'power2.in' },
        0.95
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
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/hero_stadium.jpg"
          alt="Stadium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 vignette-overlay" />
        <div className="absolute inset-0 bg-navy/55" />
      </div>

      {/* Content Preview (for transition) */}
      <div
        ref={previewRef}
        className="absolute inset-0 bg-navy-dark opacity-0 pointer-events-none"
      />

      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        {/* Globe Container (smaller than host nation sections) */}
        <div
          ref={globeRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 globe-container"
          style={{
            width: 'min(58vw, 58vh)',
            height: 'min(58vw, 58vh)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Globe Sphere */}
          <div
            className="w-full h-full rounded-full relative"
            style={{
              background: `
                radial-gradient(circle at 30% 30%, rgba(0, 255, 133, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 70% 70%, rgba(0, 51, 255, 0.1) 0%, transparent 50%),
                url('/globe_texture.jpg')
              `,
              backgroundSize: 'cover',
              boxShadow: `
                inset -20px -20px 60px rgba(0, 0, 0, 0.8),
                inset 20px 20px 60px rgba(255, 255, 255, 0.05),
                0 0 100px rgba(0, 255, 133, 0.2)
              `,
            }}
          >
            {/* Globe Grid Lines */}
            <div className="absolute inset-0 rounded-full opacity-40">
              <div
                className="absolute inset-0 rounded-full border border-electric-green/30"
                style={{
                  background: `
                    linear-gradient(90deg, transparent 49%, rgba(0, 255, 133, 0.15) 50%, transparent 51%),
                    linear-gradient(0deg, transparent 49%, rgba(0, 255, 133, 0.15) 50%, transparent 51%)
                  `,
                  backgroundSize: '20% 20%',
                }}
              />
            </div>
          </div>

          {/* Rotating Ring */}
          <svg
            className="absolute inset-0 w-full h-full animate-pulse-glow"
            viewBox="0 0 100 100"
            style={{
              transform: 'rotateX(75deg)',
            }}
          >
            <circle
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="#00FF85"
              strokeWidth="0.5"
              strokeDasharray="4 4"
              opacity="0.75"
            />
          </svg>
        </div>

        {/* Headline */}
        <div
          ref={headlineRef}
          className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-[7]"
        >
          <h2 className="heading-display text-text-primary">
            <span
              className="block text-[clamp(36px,8vw,100px)]"
              style={{ textShadow: '0 0 50px rgba(0, 255, 133, 0.4)' }}
            >
              ONE GAME.
            </span>
            <span
              className="block text-[clamp(36px,8vw,100px)] text-gradient-green"
              style={{ textShadow: '0 0 50px rgba(0, 255, 133, 0.5)' }}
            >
              ONE WORLD.
            </span>
          </h2>
        </div>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          className="absolute top-[68%] left-1/2 -translate-x-1/2 z-[8] flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#matches"
            className="cta-btn btn-primary inline-flex items-center justify-center gap-2 group"
          >
            <Calendar size={18} />
            View Match Schedule
          </a>
          <a
            href="#cities"
            className="cta-btn btn-outline inline-flex items-center justify-center gap-2 group"
          >
            <MapPin size={18} />
            Explore Host Cities
          </a>
        </div>

        {/* Micro Labels */}
        <div
          ref={labelsRef}
          className="absolute top-[4vh] left-[4vw] right-[4vw] bottom-[8vh] pointer-events-none"
        >
          <span className="micro-item micro-label text-text-secondary absolute top-0 left-0">
            JUNE 11 – JULY 19, 2026
          </span>
          <span className="micro-item micro-label text-text-secondary absolute bottom-0 right-0">
            48 TEAMS • 104 MATCHES
          </span>
        </div>
      </div>
    </section>
  );
}
