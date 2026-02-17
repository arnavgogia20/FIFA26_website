import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  className?: string;
}

export default function Navbar({ className = '' }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.5, ease: 'power2.out' }
      );
    }
  }, []);

  const navLinks = [
    { label: 'Matches', href: '#matches' },
    { label: 'Host Cities', href: '#cities' },
    { label: 'News', href: '#news' },
  ];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled ? 'glass-nav py-4' : 'py-6 bg-transparent'
      } ${className}`}
    >
      <div className="w-full px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-electric-green flex items-center justify-center">
            <span className="text-navy font-display font-bold text-lg">26</span>
          </div>
          <span className="font-display font-bold text-text-primary text-sm tracking-wider hidden sm:block group-hover:text-electric-green transition-colors">
            FIFA WORLD CUP
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-text-secondary text-sm font-medium hover:text-electric-green transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-electric-green transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#tickets"
            className="px-5 py-2.5 bg-electric-green text-navy font-display font-bold text-xs uppercase tracking-wider rounded-xl hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5"
          >
            Get Tickets
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-text-primary hover:text-electric-green transition-colors"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 glass-nav transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-text-primary text-lg font-medium hover:text-electric-green transition-colors py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#tickets"
            className="mt-4 px-5 py-3 bg-electric-green text-navy font-display font-bold text-sm uppercase tracking-wider rounded-xl text-center"
          >
            Get Tickets
          </a>
        </div>
      </div>
    </nav>
  );
}
