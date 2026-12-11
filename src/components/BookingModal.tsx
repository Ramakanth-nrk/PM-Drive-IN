import React, { useState } from 'react';
import { Calendar, Clock, Info, MessageCircle, Minus, Phone, Plus, User, X } from 'lucide-react';
import { BUSINESS_INFO, GAMES, TIME_SLOTS } from '../data/defaults';
import { useEscapeKey } from '../hooks/useEscapeKey';
import type { BookingFormState, GameId } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  initialGameId?: GameId;
  onClose: () => void;
}

function getTodayDateString(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialGameId = 'box-cricket',
  onClose,
}) => {
  const [form, setForm] = useState<BookingFormState>({
    customerName: '',
    mobileNumber: '',
    gameId: initialGameId,
    bookingDate: getTodayDateString(),
    preferredTime: '06:00 PM',
    durationHours: 1,
  });
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  const selectedGame = GAMES.find((g) => g.id === form.gameId) ?? GAMES[0];
  const totalPrice = selectedGame.pricePerHour * form.durationHours;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = form.customerName.trim();
    const cleanedPhone = form.mobileNumber.replace(/\D/g, '');

    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!form.bookingDate) {
      setErrorMsg('Please select a booking date.');
      return;
    }

    setErrorMsg('');

    const messageLines = [
      '*PM Drive-In — Booking Request*',
      `Name: ${trimmedName}`,
      `Mobile: ${form.mobileNumber.trim()}`,
      `Game: ${selectedGame.name} (₹${selectedGame.pricePerHour}/hour)`,
      `Date: ${form.bookingDate}`,
      `Preferred Time: ${form.preferredTime}`,
      `Duration: ${form.durationHours} ${form.durationHours === 1 ? 'hour' : 'hours'}`,
      `Estimated Total: ₹${totalPrice.toLocaleString('en-IN')}`,
      '',
      '_Note: Subject to slot availability & confirmation._',
    ];

    const whatsappHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#151719] shadow-2xl shadow-black/70 animate-fade-up max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-[#090B0D]/60">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#FF8A00] uppercase">
              BOOKING ENQUIRY
            </p>
            <h2 id="booking-modal-title" className="font-display text-xl font-bold text-white">
              Reserve Your Slot
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 bg-[#090B0D] p-2 text-[#B0B0B0] hover:border-[#FF8A00]/50 hover:text-white transition-colors cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4">
          {errorMsg && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-300">
              {errorMsg}
            </div>
          )}

          {/* Customer Name & Mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#D4D4D8]">
                Customer Name *
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A8D93]" />
                <input
                  type="text"
                  required
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-white/10 bg-[#090B0D] py-2.5 pl-9 pr-3 text-sm text-white placeholder-[#6B7280] focus:border-[#FF8A00] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#D4D4D8]">
                Mobile Number *
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A8D93]" />
                <input
                  type="tel"
                  required
                  value={form.mobileNumber}
                  onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-white/10 bg-[#090B0D] py-2.5 pl-9 pr-3 text-sm text-white placeholder-[#6B7280] focus:border-[#FF8A00] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Game Selection */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#D4D4D8]">
              Select Game *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {GAMES.map((game) => {
                const active = form.gameId === game.id;
                return (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => setForm({ ...form, gameId: game.id })}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#FF8A00] bg-[#FF8A00]/15 text-white'
                        : 'border-white/10 bg-[#090B0D] text-[#B0B0B0] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <p className="text-xs font-bold leading-tight">{game.name}</p>
                    <p className="mt-1 text-[11px] font-semibold text-[#FFB347]">
                      ₹{game.pricePerHour}/hr
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#D4D4D8]">
                Booking Date *
              </label>
              <div className="relative">
                <Calendar className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A8D93]" />
                <input
                  type="date"
                  required
                  min={getTodayDateString()}
                  value={form.bookingDate}
                  onChange={(e) => setForm({ ...form, bookingDate: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#090B0D] py-2.5 pl-9 pr-3 text-sm text-white focus:border-[#FF8A00] focus:outline-none [color-scheme:dark]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#D4D4D8]">
                Preferred Time *
              </label>
              <div className="relative">
                <Clock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A8D93]" />
                <select
                  value={form.preferredTime}
                  onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#090B0D] py-2.5 pl-9 pr-3 text-sm text-white focus:border-[#FF8A00] focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Duration & Auto-Calculated Price */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#090B0D] p-4">
            <div>
              <span className="block text-xs font-semibold text-[#D4D4D8]">Duration (Hours)</span>
              <div className="mt-2 inline-flex items-center gap-3 rounded-lg border border-white/10 bg-[#151719] px-2 py-1">
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      durationHours: Math.max(1, prev.durationHours - 1),
                    }))
                  }
                  disabled={form.durationHours <= 1}
                  className="rounded p-1 text-[#B0B0B0] hover:bg-white/10 hover:text-white disabled:opacity-40 cursor-pointer"
                  aria-label="Decrease hours"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[3.5rem] text-center text-sm font-bold text-white">
                  {form.durationHours} {form.durationHours === 1 ? 'hr' : 'hrs'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      durationHours: Math.min(8, prev.durationHours + 1),
                    }))
                  }
                  disabled={form.durationHours >= 8}
                  className="rounded p-1 text-[#B0B0B0] hover:bg-white/10 hover:text-white disabled:opacity-40 cursor-pointer"
                  aria-label="Increase hours"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="text-right">
              <span className="block text-xs text-[#B0B0B0]">Estimated Total</span>
              <span className="font-display text-2xl font-extrabold text-[#FF8A00]">
                ₹{totalPrice.toLocaleString('en-IN')}
              </span>
              <span className="block text-[11px] text-[#8A8D93]">
                ₹{selectedGame.pricePerHour}/hr × {form.durationHours}{' '}
                {form.durationHours === 1 ? 'hr' : 'hrs'}
              </span>
            </div>
          </div>

          {/* Availability Notice */}
          <div className="flex items-start gap-2.5 rounded-xl border border-[#FF8A00]/25 bg-[#FF8A00]/10 px-3.5 py-2.5 text-xs text-[#FFB347]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A00]" />
            <p>
              Bookings are subject to slot availability and confirmation by the PM Drive-In team via WhatsApp.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF8A00] to-[#FFB347] px-5 py-3.5 text-sm font-bold text-[#090B0D] shadow-lg shadow-[#FF8A00]/20 transition-all hover:brightness-110 cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 stroke-[2.4]" />
            <span>Send Booking Request</span>
          </button>
        </form>
      </div>
    </div>
  );
};
