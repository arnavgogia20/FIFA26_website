import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HostNationSectionProps {
  nation: string;
  nationNumber: string;
  className?: string;
}

export default function HostNationSection({
  nation,
  nationNumber,
  className = '',
}: HostNationSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=125%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      // Globe scales up and rotates in
      scrollTl.fromTo(
        globeRef.current,
        { scale: 0.35, rotateY: -110, opacity: 0 },
        { scale: 1, rotateY: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      // Ring scales in
      scrollTl.fromTo(
        ringRef.current,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 0.75, ease: 'power2.out' },
        0.06
      );

      // Headline rises up
      scrollTl.fromTo(
        headlineRef.current,
        { y: '18vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      // Micro labels fade in
      const microItems = labelsRef.current?.querySelectorAll('.micro-item');
      if (microItems && microItems.length > 0) {
        scrollTl.fromTo(
          microItems,
          { y: -10, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
          0.18
        );
      }

      // SETTLE (30% - 70%): Globe continues rotating slowly
      scrollTl.to(
        globeRef.current,
        { rotateY: 18, ease: 'none' },
        0.3
      );

      // EXIT (70% - 100%)
      // Headline exits upward
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Globe scales up and rotates out
      scrollTl.fromTo(
        globeRef.current,
        { scale: 1, rotateY: 18, opacity: 1 },
        { scale: 1.18, rotateY: 90, opacity: 0.35, ease: 'power2.in' },
        0.7
      );

      // Ring fades out
      scrollTl.fromTo(
        ringRef.current,
        { opacity: 0.75 },
        { opacity: 0, ease: 'power2.in' },
        0.85
      );

      // Labels fade
      scrollTl.fromTo(
        labelsRef.current,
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
      {/* Background Image (same as hero for continuity) */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/hero_stadium.jpg"
          alt="Stadium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 vignette-overlay" />
        <div className="absolute inset-0 bg-navy/50" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        {/* Globe Container */}
        <div
          ref={globeRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 globe-container"
          style={{
            width: 'min(72vw, 72vh)',
            height: 'min(72vw, 72vh)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Globe Sphere */}
          <div
            className="w-full h-full rounded-full relative"
            style={{
              background: `
                radial-gradient(circle at 30% 30%, rgba(0, 255, 133, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 70% 70%, rgba(0, 51, 255, 0.1) 0%, transparent 50%),
                url('/globe_texture.jpg')
              `,
              backgroundSize: 'cover',
              boxShadow: `
                inset -20px -20px 60px rgba(0, 0, 0, 0.8),
                inset 20px 20px 60px rgba(255, 255, 255, 0.05),
                0 0 80px rgba(0, 255, 133, 0.15)
              `,
            }}
          >
            {/* Globe Grid Lines */}
            <div className="absolute inset-0 rounded-full opacity-30">
              <div
                className="absolute inset-0 rounded-full border border-electric-green/20"
                style={{
                  background: `
                    linear-gradient(90deg, transparent 49%, rgba(0, 255, 133, 0.1) 50%, transparent 51%),
                    linear-gradient(0deg, transparent 49%, rgba(0, 255, 133, 0.1) 50%, transparent 51%)
                  `,
                  backgroundSize: '20% 20%',
                }}
              />
            </div>
          </div>

          {/* Rotating Ring */}
          <svg
            ref={ringRef}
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
        <h2
          ref={headlineRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 heading-display text-text-primary text-[clamp(40px,10vw,140px)] z-[7] text-center whitespace-nowrap"
          style={{
            textShadow: '0 0 60px rgba(0, 255, 133, 0.3)',
          }}
        >
          {nation}
        </h2>

        {/* Micro Labels */}
        <div
          ref={labelsRef}
          className="absolute top-[4vh] left-[4vw] right-[4vw] bottom-[8vh] pointer-events-none"
        >
          <span className="micro-item micro-label text-text-secondary absolute top-0 left-0">
            HOST NATION {nationNumber}
          </span>
          <span className="micro-item micro-label text-text-secondary absolute bottom-0 right-0">
            23 CITIES
          </span>
        </div>
      </div>
    </section>
  );
}
