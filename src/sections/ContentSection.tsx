import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, Calendar, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ContentSectionProps {
  className?: string;
}

const matches = [
  { match: 'Match 1', date: 'June 11', city: 'Los Angeles', teams: 'USA vs TBD' },
  { match: 'Match 2', date: 'June 12', city: 'Vancouver', teams: 'CAN vs TBD' },
  { match: 'Match 3', date: 'June 12', city: 'Mexico City', teams: 'MEX vs TBD' },
  { match: 'Match 4', date: 'June 13', city: 'New York', teams: 'TBD vs TBD' },
  { match: 'Match 5', date: 'June 14', city: 'Toronto', teams: 'TBD vs TBD' },
  { match: 'Match 6', date: 'June 15', city: 'Guadalajara', teams: 'TBD vs TBD' },
];

const cities = [
  { name: 'Los Angeles', image: '/city_la.jpg', country: 'USA' },
  { name: 'New York', image: '/city_ny.jpg', country: 'USA' },
  { name: 'Toronto', image: '/city_toronto.jpg', country: 'Canada' },
  { name: 'Vancouver', image: '/city_vancouver.jpg', country: 'Canada' },
  { name: 'Mexico City', image: '/city_mexicocity.jpg', country: 'Mexico' },
  { name: 'Guadalajara', image: '/city_guadalajara.jpg', country: 'Mexico' },
];

export default function ContentSection({ className = '' }: ContentSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const matchesHeadingRef = useRef<HTMLDivElement>(null);
  const matchesListRef = useRef<HTMLDivElement>(null);
  const citiesHeadingRef = useRef<HTMLDivElement>(null);
  const citiesGridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Matches Heading Animation
      gsap.fromTo(
        matchesHeadingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: matchesHeadingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Match Cards Animation
      const matchCards = matchesListRef.current?.querySelectorAll('.match-card');
      if (matchCards) {
        gsap.fromTo(
          matchCards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: matchesListRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Cities Heading Animation
      gsap.fromTo(
        citiesHeadingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: citiesHeadingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // City Cards Animation
      const cityCards = citiesGridRef.current?.querySelectorAll('.city-card');
      if (cityCards) {
        gsap.fromTo(
          cityCards,
          { y: 50, scale: 0.98, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: citiesGridRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="matches"
      className={`relative w-full bg-navy-dark py-20 lg:py-32 ${className}`}
    >
      {/* Background Vignette */}
      <div className="absolute inset-0 bg-gradient-radial from-navy-light/30 via-transparent to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        {/* Matches Section */}
        <div ref={matchesHeadingRef} className="flex items-end justify-between mb-10">
          <div>
            <span className="micro-label text-electric-green mb-2 block">
              FIXTURES
            </span>
            <h3 className="heading-display text-text-primary text-3xl lg:text-4xl">
              Upcoming Matches
            </h3>
          </div>
          <a
            href="#"
            className="hidden sm:inline-flex items-center gap-2 text-text-secondary hover:text-electric-green transition-colors text-sm font-medium"
          >
            Full fixture list
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Matches List */}
        <div ref={matchesListRef} className="space-y-3 mb-20">
          {matches.map((match, index) => (
            <div
              key={index}
              className="match-card flex items-center justify-between p-5 lg:p-6"
            >
              <div className="flex items-center gap-4 lg:gap-8">
                <div className="w-12 h-12 rounded-xl bg-electric-green/10 flex items-center justify-center">
                  <span className="font-display font-bold text-electric-green text-sm">
                    {match.match.split(' ')[1]}
                  </span>
                </div>
                <div>
                  <p className="font-display font-bold text-text-primary">
                    {match.teams}
                  </p>
                  <p className="text-text-secondary text-sm flex items-center gap-4 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {match.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {match.city}
                    </span>
                  </p>
                </div>
              </div>
              <button className="px-4 py-2 border border-text-primary/20 rounded-lg text-text-secondary text-sm hover:border-electric-green hover:text-electric-green transition-colors">
                Details
              </button>
            </div>
          ))}
        </div>

        {/* Host Cities Section */}
        <div
          ref={citiesHeadingRef}
          id="cities"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="micro-label text-electric-green mb-2 block">
              VENUES
            </span>
            <h3 className="heading-display text-text-primary text-3xl lg:text-4xl">
              Host Cities
            </h3>
          </div>
          <p className="text-text-secondary max-w-md lg:text-right">
            23 cities across three nations. Every stadium a stage. Every match a
            memory.
          </p>
        </div>

        {/* Cities Grid */}
        <div
          ref={citiesGridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {cities.map((city, index) => (
            <div key={index} className="city-card card-host-city group cursor-pointer">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <span className="micro-label text-electric-green mb-1 block">
                  {city.country}
                </span>
                <h4 className="font-display font-bold text-text-primary text-xl">
                  {city.name}
                </h4>
              </div>
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-electric-green/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: '48', label: 'Teams', icon: Users },
            { value: '104', label: 'Matches', icon: Calendar },
            { value: '23', label: 'Cities', icon: MapPin },
            { value: '3', label: 'Nations', icon: MapPin },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-navy-light/30 rounded-2xl border border-text-primary/5"
            >
              <stat.icon
                size={24}
                className="mx-auto mb-3 text-electric-green"
              />
              <p className="heading-display text-electric-green text-3xl lg:text-4xl">
                {stat.value}
              </p>
              <p className="text-text-secondary text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
