import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Twitter, Instagram, Youtube, Facebook } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  className?: string;
}

export default function FooterSection({ className = '' }: FooterSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const newsletterRef = useRef<HTMLDivElement>(null);
  const footerLinksRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Newsletter Animation
      gsap.fromTo(
        newsletterRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: newsletterRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Footer Links Animation
      const links = footerLinksRef.current?.querySelectorAll('.footer-item');
      if (links) {
        gsap.fromTo(
          links,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: footerLinksRef.current,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  const footerLinks = [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Accessibility', href: '#' },
    { label: 'Contact', href: '#' },
  ];

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer
      ref={sectionRef}
      id="news"
      className={`relative w-full bg-navy-dark pt-20 pb-8 ${className}`}
    >
      {/* Stadium Lights Gradient at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-navy/80 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        {/* Newsletter Section */}
        <div
          ref={newsletterRef}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-text-primary/10"
        >
          <div>
            <h3 className="heading-display text-text-primary text-2xl lg:text-3xl mb-2">
              Get the latest updates
            </h3>
            <p className="text-text-secondary">
              Subscribe for match schedules, ticket releases, and exclusive news.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full px-5 py-4 bg-navy-light/50 border border-text-primary/10 rounded-xl text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-electric-green transition-colors"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-4 bg-electric-green text-navy font-display font-bold text-sm uppercase tracking-wider rounded-xl hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
            >
              {isSubmitted ? 'Subscribed!' : 'Subscribe'}
              <Send size={16} />
            </button>
          </form>
        </div>

        {/* Footer Links */}
        <div
          ref={footerLinksRef}
          className="py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          {/* Logo & Copyright */}
          <div className="footer-item flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-electric-green flex items-center justify-center">
              <span className="text-navy font-display font-bold text-xl">26</span>
            </div>
            <div>
              <p className="font-display font-bold text-text-primary">
                FIFA WORLD CUP
              </p>
              <p className="text-text-secondary text-sm">
                © 2026 FIFA. All rights reserved.
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="footer-item flex flex-wrap gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-text-secondary hover:text-electric-green transition-colors text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="footer-item flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-navy-light/50 flex items-center justify-center text-text-secondary hover:text-electric-green hover:bg-electric-green/10 transition-all"
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-text-primary/5 text-center">
          <p className="text-text-secondary/60 text-xs">
            FIFA World Cup 2026™ • United States • Canada • Mexico
          </p>
        </div>
      </div>
    </footer>
  );
}
