import React, { useState } from 'react';
import { CalendarCheck, ChevronLeft, ChevronRight, CircleDot, Flame, Trophy } from 'lucide-react';
import { GAMES } from '../data/defaults';
import { useSiteData } from '../hooks/useSiteData';
import type { GameId } from '../types';

interface GamesSectionProps {
  onSelectGame: (gameId: GameId) => void;
}

export const GamesSection: React.FC<GamesSectionProps> = ({ onSelectGame }) => {
  const { media } = useSiteData();
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);

  const handlePrev = () => {
    setHighlightedIndex((prev) => (prev - 1 + GAMES.length) % GAMES.length);
  };

  const handleNext = () => {
    setHighlightedIndex((prev) => (prev + 1) % GAMES.length);
  };

  const renderGameIcon = (badgeIcon: 'cricket' | 'volleyball' | 'pool') => {
    switch (badgeIcon) {
      case 'cricket':
        return <Trophy className="h-4 w-4 text-[#FF8A00]" />;
      case 'volleyball':
        return <Flame className="h-4 w-4 text-[#FFB347]" />;
      case 'pool':
        return <CircleDot className="h-4 w-4 text-[#D4D4D8]" />;
    }
  };

  return (
    <section id="games" className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Section Header */}
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#FF8A00] uppercase">
            GAMES &amp; PRICING
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white">
            Play Your Favorite Games
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous game highlight"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#151719] text-[#B0B0B0] transition-colors hover:border-[#FF8A00]/60 hover:text-white cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next game highlight"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#FF8A00] to-[#FFB347] text-[#090B0D] shadow-md shadow-[#FF8A00]/20 transition-transform hover:scale-105 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* 3 Horizontal Image-Based Cards on Desktop, Stacked on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {GAMES.map((game, index) => {
          const isHighlighted = index === highlightedIndex;
          const imageSrc = media[game.slotKey];

          return (
            <article
              key={game.id}
              className={`group rounded-2xl border bg-[#151719] p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50 flex flex-col sm:flex-row gap-3.5 items-stretch ${
                isHighlighted
                  ? 'border-[#FF8A00]/50 shadow-lg shadow-[#FF8A00]/10'
                  : 'border-white/10 hover:border-[#FF8A00]/40'
              }`}
            >
              {/* Left Game Photograph */}
              <div className="relative w-full sm:w-[46%] lg:w-[45%] shrink-0 overflow-hidden rounded-xl bg-[#090B0D] aspect-[16/10] sm:aspect-auto sm:min-h-[175px]">
                <img
                  src={imageSrc}
                  alt={`${game.name} at PM Drive-In Medak`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* Right Content */}
              <div className="flex flex-1 flex-col justify-between py-1 pr-0.5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/10">
                      {renderGameIcon(game.badgeIcon)}
                    </span>
                    <h3 className="font-display text-base sm:text-[17px] font-bold text-white leading-tight">
                      {game.name}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#B0B0B0]">
                    {game.description}
                  </p>
                </div>

                <div className="mt-4 space-y-2.5">
                  {/* Highlighted Pricing Pill */}
                  <div className="inline-flex items-baseline gap-1 rounded-full border border-[#FF8A00]/40 bg-[#090B0D]/90 px-3.5 py-1.5">
                    <span className="font-display text-base font-extrabold text-[#FFB347]">
                      ₹{game.pricePerHour}
                    </span>
                    <span className="text-xs font-medium text-[#B0B0B0]">
                      {game.unitLabel}
                    </span>
                  </div>

                  {/* Book Now CTA */}
                  <button
                    type="button"
                    onClick={() => onSelectGame(game.id)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF8A00] to-[#FFB347] px-4 py-2 text-xs font-bold text-[#090B0D] shadow-md shadow-[#FF8A00]/15 transition-all duration-200 hover:brightness-110 cursor-pointer"
                  >
                    <CalendarCheck className="h-3.5 w-3.5 stroke-[2.4]" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
