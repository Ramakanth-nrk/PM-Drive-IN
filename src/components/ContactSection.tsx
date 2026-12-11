import React from 'react';
import { ArrowUpRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/defaults';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-4 pb-10 space-y-6">
      {/* Horizontal Contact Strip matching Reference UI */}
      <div className="rounded-2xl border border-white/10 bg-[#151719] p-5 sm:p-6 shadow-xl shadow-black/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Address & Business */}
          <div className="lg:col-span-4 flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF8A00]/15 text-[#FF8A00] border border-[#FF8A00]/30">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Visit {BUSINESS_INFO.name}
              </h2>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#B0B0B0]">
                {BUSINESS_INFO.address}
              </p>
              <p className="mt-1.5 text-xs text-[#FFB347] font-medium">
                {BUSINESS_INFO.shortLocation} • {BUSINESS_INFO.displayPhone} /{' '}
                {BUSINESS_INFO.secondaryPhoneDisplay}
              </p>
            </div>
          </div>

          {/* Quick Contact Action Pills */}
          <div className="lg:col-span-5 flex flex-wrap items-center gap-2.5">
            <a
              href={BUSINESS_INFO.callHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090B0D] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:border-[#FF8A00]/60 hover:bg-[#101317]"
              title={`Call ${BUSINESS_INFO.callDisplay}`}
            >
              <Phone className="h-4 w-4 text-[#FF8A00]" />
              <span>{BUSINESS_INFO.formattedPhone}</span>
            </a>

            <a
              href={BUSINESS_INFO.secondaryPhoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090B0D] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:border-[#FF8A00]/60 hover:bg-[#101317]"
              title={`Call ${BUSINESS_INFO.secondaryPhoneDisplay}`}
            >
              <Phone className="h-4 w-4 text-[#FFB347]" />
              <span>{BUSINESS_INFO.secondaryPhoneFormatted}</span>
            </a>

            <a
              href={BUSINESS_INFO.whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090B0D] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:border-[#25D366]/60 hover:bg-[#101317]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090B0D] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:border-[#FF8A00]/60 hover:bg-[#101317]"
            >
              <MapPin className="h-4 w-4 text-[#FF8A00]" />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Map Preview Card */}
          <div className="lg:col-span-3">
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-xl border border-white/15 bg-[#090B0D] h-28"
              aria-label="Open PM Drive-In, Medak in Google Maps"
            >
              <iframe
                title="PM Drive-In Medak Map"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                className="pointer-events-none h-full w-full border-0 opacity-85 grayscale-[20%] contrast-110"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent flex items-end justify-between p-2.5">
                <div className="rounded-lg bg-[#090B0D]/90 border border-white/15 px-2.5 py-1 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#FF8A00]" />
                  <span className="text-[11px] font-semibold text-white">
                    {BUSINESS_INFO.shortLocation}
                  </span>
                </div>
                <span className="rounded-lg bg-[#FF8A00] p-1.5 text-[#090B0D] transition-transform group-hover:scale-110">
                  <ExternalLink className="h-3 w-3 stroke-[2.5]" />
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Follow & Connect With Us Section */}
      <div className="rounded-2xl border border-white/10 bg-[#111316] p-5 sm:p-7 shadow-xl shadow-black/40">
        <div>
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#FF8A00] uppercase">
            STAY CONNECTED
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white">
            Follow &amp; Connect With Us
          </h3>
          <p className="mt-1.5 text-sm text-[#B0B0B0]">
            Stay updated with the latest games, events and moments at PM Drive-In.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Instagram Card */}
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-between gap-4 rounded-xl border border-[#DD2A7B]/35 bg-gradient-to-r from-[#8134AF]/15 via-[#DD2A7B]/10 to-[#F58529]/10 px-5 py-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#DD2A7B]/75 hover:shadow-lg hover:shadow-[#DD2A7B]/15"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#DD2A7B]/35 bg-[#090B0D]/80 transition-transform duration-300 group-hover:scale-105">
                <InstagramIcon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-white">Instagram</p>
                <p className="text-sm text-[#D4D4D8] truncate">
                  {BUSINESS_INFO.instagramHandle}
                </p>
                <p className="mt-0.5 text-xs font-semibold bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] bg-clip-text text-transparent">
                  Follow Us
                </p>
              </div>
            </div>

            <ArrowUpRight className="h-5 w-5 shrink-0 text-[#DD2A7B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* WhatsApp Card */}
          <a
            href={BUSINESS_INFO.whatsappChatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-between gap-4 rounded-xl border border-[#25D366]/35 bg-[#25D366]/[0.07] px-5 py-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25D366]/75 hover:bg-[#25D366]/[0.12] hover:shadow-lg hover:shadow-[#25D366]/15"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#25D366]/35 bg-[#090B0D]/80 transition-transform duration-300 group-hover:scale-105">
                <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-white">WhatsApp</p>
                <p className="text-sm text-[#D4D4D8] truncate">
                  {BUSINESS_INFO.whatsappDisplay}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#25D366]">
                  Chat with Us
                </p>
              </div>
            </div>

            <ArrowUpRight className="h-5 w-5 shrink-0 text-[#25D366] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
