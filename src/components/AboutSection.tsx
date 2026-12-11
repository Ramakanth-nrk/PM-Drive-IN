import React from 'react';
import { MapPin, PartyPopper, Trophy, Users, UtensilsCrossed } from 'lucide-react';
import { BUSINESS_INFO } from '../data/defaults';

const HIGHLIGHTS = [
  {
    icon: Trophy,
    label: 'Multiple Games',
  },
  {
    icon: UtensilsCrossed,
    label: 'Food Court',
  },
  {
    icon: Users,
    label: 'Perfect for Groups',
  },
  {
    icon: PartyPopper,
    label: 'Events & Celebrations',
  },
  {
    icon: MapPin,
    label: 'Location',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pb-10">
      <div className="rounded-2xl border border-white/10 bg-[#151719] px-5 py-6 sm:px-8 sm:py-7 shadow-xl shadow-black/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Heading */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#FF8A00] uppercase">
              ABOUT US
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-[26px] font-extrabold leading-tight text-white">
              What is
              <br className="hidden lg:block" /> PM Drive-In?
            </h2>
          </div>

          {/* Center Description */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-7">
            <p className="text-sm leading-relaxed text-[#B0B0B0]">
              {BUSINESS_INFO.aboutDescription}
            </p>
          </div>

          {/* Right 5 Icon Highlights */}
          <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-6">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-2">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="group flex flex-col items-center justify-start text-center rounded-xl px-2 py-2.5 transition-all duration-200 hover:bg-white/[0.04]"
                  >
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF8A00]/12 text-[#FFB347] border border-[#FF8A00]/25 transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#FF8A00]/20">
                      <Icon className="h-5 w-5 stroke-[2]" />
                    </div>
                    <span className="text-xs font-semibold leading-snug text-[#E4E4E7] group-hover:text-white">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
