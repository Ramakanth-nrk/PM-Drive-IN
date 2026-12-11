import React from 'react';
import { CalendarCheck, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/defaults';
import { useSiteData } from '../hooks/useSiteData';

interface HeroSectionProps {
  onBookGame: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookGame }) => {
  const { media } = useSiteData();

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#090B0D] min-h-[530px] sm:min-h-[570px] lg:min-h-[600px] flex items-center"
    >
      {/* Subtle full-width night sports atmosphere so there are zero hard edges */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/gallery/venue-night-courtyard.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-20 blur-[2px] scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #090B0D 0%, rgba(9,11,13,0.92) 38%, rgba(9,11,13,0.72) 68%, rgba(9,11,13,0.85) 100%)',
          }}
        />
      </div>

      {/* Right-aligned Hero Photo melted seamlessly into #090B0D background (no card/box/seam) */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[75%] lg:w-[54%] xl:w-[50%]"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 88% at 62% 52%, #000 42%, rgba(0,0,0,0.65) 66%, transparent 94%)',
          maskImage:
            'radial-gradient(ellipse 82% 88% at 62% 52%, #000 42%, rgba(0,0,0,0.65) 66%, transparent 94%)',
        }}
      >
        <img
          src={media.hero}
          alt="PM Drive-In – Eat & Play illuminated signage in Medak"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[center_68%] brightness-105 contrast-105"
        />
        {/* Extra mobile readability fade on small screens */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090B0D]/90 via-[#090B0D]/45 to-transparent lg:from-[#090B0D]/60 lg:via-transparent lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090B0D] via-transparent to-[#090B0D]/60" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="max-w-xl lg:max-w-2xl">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-[#D4D4D8] uppercase mb-3">
            {BUSINESS_INFO.eyebrow}
          </p>

          <h1 className="font-display italic font-black text-5xl sm:text-6xl lg:text-[68px] leading-[1.02] tracking-tight uppercase drop-shadow-lg">
            <span className="text-white">PM</span>{' '}
            <span className="text-[#FF8A00]">DRIVE-IN</span>
          </h1>

          <p className="mt-3.5 text-lg sm:text-2xl font-bold tracking-wide text-white">
            Play <span className="text-[#FF8A00] mx-1">•</span> Eat
          </p>

          <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[#B0B0B0]">
            {BUSINESS_INFO.heroDescription}
          </p>

          {/* Primary CTA Group */}
          <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-3.5">
            <button
              type="button"
              onClick={onBookGame}
              className="inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#FF8A00] to-[#FFB347] px-5 py-3 text-sm font-bold text-[#090B0D] shadow-lg shadow-[#FF8A00]/25 transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4 stroke-[2.4]" />
              <span>Book a Game</span>
            </button>

            <a
              href={BUSINESS_INFO.callHref}
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#151719]/90 backdrop-blur-sm px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#FF8A00]/60 hover:bg-[#1C1F23] hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4 text-white" />
              <span>Call Now</span>
            </a>

            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#151719]/90 backdrop-blur-sm px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#FF8A00]/60 hover:bg-[#1C1F23] hover:-translate-y-0.5"
            >
              <MapPin className="h-4 w-4 text-[#FF8A00]" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
