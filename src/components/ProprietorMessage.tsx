import React from 'react';
import { MapPin, Quote } from 'lucide-react';
import { PROPRIETOR_CONFIG } from '../data/defaults';
import type { ProprietorConfig } from '../types';

interface ProprietorMessageProps {
  config?: ProprietorConfig;
}

export const ProprietorMessage: React.FC<ProprietorMessageProps> = ({
  config = PROPRIETOR_CONFIG,
}) => {
  return (
    <section
      id="proprietor-message"
      aria-labelledby="proprietor-heading"
      className="bg-[#090B0D] mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-4 sm:py-6"
    >
      <div className="animate-fade-up mx-auto max-w-4xl rounded-2xl border border-white/10 bg-[#151719] px-6 py-8 sm:px-10 sm:py-10 shadow-xl shadow-black/45">
        {/* Centered Section Label & Heading */}
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#FF8A00] uppercase">
            {config.sectionLabel}
          </p>
          <h2
            id="proprietor-heading"
            className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-white"
          >
            {config.heading}
          </h2>
        </div>

        {/* Large Orange Quotation Icon */}
        <div className="mt-6 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FF8A00]/30 bg-[#FF8A00]/10">
            <Quote className="h-6 w-6 text-[#FF8A00]" aria-hidden="true" />
          </div>
        </div>

        {/* Elegant Italic Message */}
        <blockquote className="mx-auto mt-5 max-w-3xl text-center">
          <p className="text-base sm:text-lg leading-relaxed italic text-[#E4E4E7]">
            &ldquo;{config.message}&rdquo;
          </p>
        </blockquote>

        {/* Subtle Horizontal Divider */}
        <div className="mx-auto my-6 h-px w-full max-w-md bg-white/10" aria-hidden="true" />

        {/* Proprietor Details Below Divider (Photo side-by-side with details) */}
        <div className="flex items-center justify-center gap-5 sm:gap-6">
          <div className="h-32 w-32 sm:h-36 sm:w-36 shrink-0 overflow-hidden rounded-full border-2 border-[#FF8A00] bg-[#090B0D] shadow-lg shadow-black/50">
            <img
              src={config.photo}
              alt={`${config.name} — ${config.designation}`}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="text-left">
            <p className="font-display text-base sm:text-lg font-bold text-white">
              {config.name}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#FF8A00]">
              {config.designation}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#B0B0B0]">
              <MapPin className="h-3.5 w-3.5 text-[#FF8A00]" aria-hidden="true" />
              <span>{config.location}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
