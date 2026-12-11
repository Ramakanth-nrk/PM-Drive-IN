import React from 'react';
import { useSiteData } from '../hooks/useSiteData';

export const FoodCourtSection: React.FC = () => {
  const { media } = useSiteData();

  return (
    <section id="food-court" className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#151719] shadow-xl shadow-black/40">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          {/* Left Food Photography with smooth fade */}
          <div className="relative md:col-span-5 h-52 sm:h-60 md:h-48 lg:h-52 overflow-hidden">
            <img
              src={media.foodCourt}
              alt="Fresh snacks, burgers, pizza, and chilled drinks at PM Drive-In Food Court"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden md:block"
              style={{
                background:
                  'linear-gradient(90deg, rgba(21,23,25,0.05) 0%, rgba(21,23,25,0.35) 65%, #151719 100%)',
              }}
            />
            <div className="pointer-events-none absolute inset-0 md:hidden bg-gradient-to-t from-[#151719] via-transparent to-transparent" />
          </div>

          {/* Center / Right Content */}
          <div className="relative md:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 px-6 py-6 sm:px-8 lg:pr-14">
            <div className="max-w-xl relative z-10">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#FF8A00] uppercase">
                FOOD COURT
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white">
                Play. Eat. Repeat.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B0B0B0]">
                Refuel after your game with a delicious selection of food and drinks at our Food Court.
              </p>
            </div>

            {/* Subtle decorative burger outline watermark matching reference UI */}
            <svg
              viewBox="0 0 120 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 h-32 w-32 text-[#FF8A00]/[0.08] hidden lg:block"
              aria-hidden="true"
            >
              <path
                d="M22 42C22 25 39 14 60 14C81 14 98 25 98 42H22Z"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path d="M18 52H102" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path
                d="M20 62C28 66 36 58 44 62C52 66 60 58 68 62C76 66 84 58 92 62C96 64 100 62 102 62"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M24 72H96V78C96 84 91 88 85 88H35C29 88 24 84 24 78V72Z"
                stroke="currentColor"
                strokeWidth="3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
