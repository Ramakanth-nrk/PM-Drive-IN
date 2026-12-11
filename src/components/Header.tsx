import React, { useEffect, useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { Logo } from './Logo';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'games', label: 'Games & Pricing' },
  { id: 'food-court', label: 'Food Court' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

interface HeaderProps {
  onBookNow: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookNow }) => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const scrollPos = window.scrollY + 130;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#090B0D]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40'
          : 'bg-[#090B0D]/90 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-20 sm:h-[84px] max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00] rounded-lg"
          aria-label="PM Drive-In Home"
        >
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#FF8A00]' : 'text-[#D4D4D8] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#FF8A00] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBookNow}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#FF8A00] to-[#FFB347] px-4 py-2.5 text-sm font-bold text-[#090B0D] shadow-md shadow-[#FF8A00]/20 transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4 stroke-[2.4]" />
            <span>Book Now</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-white/10 bg-[#151719] p-2.5 text-white hover:border-[#FF8A00]/50 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#090B0D]/98 px-4 py-4 space-y-2 animate-fade-up">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#FF8A00]/15 text-[#FF8A00] border border-[#FF8A00]/30'
                    : 'text-[#D4D4D8] hover:bg-[#151719] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookNow();
            }}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF8A00] to-[#FFB347] px-4 py-3 text-sm font-bold text-[#090B0D] cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4 stroke-[2.4]" />
            <span>Book Now</span>
          </button>
        </div>
      )}
    </header>
  );
};
