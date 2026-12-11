import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/defaults';
import { Logo } from './Logo';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'games', label: 'Games & Pricing' },
  { id: 'food-court', label: 'Food Court' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const currentYear = CURRENT_YEAR;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#060709]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <Logo size="lg" />
            <p className="text-sm font-semibold tracking-wider text-[#FFB347]">
              {BUSINESS_INFO.footerTagline}
            </p>
            <p className="text-xs leading-relaxed text-[#B0B0B0] max-w-xs">
              {BUSINESS_INFO.heroDescription}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-[0.2em] text-[#FF8A00] uppercase">
              Quick Links
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="text-[#B0B0B0] transition-colors hover:text-[#FF8A00]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-xs font-bold tracking-[0.2em] text-[#FF8A00] uppercase">
              Contact &amp; Location
            </h3>
            <p className="flex items-start gap-2 text-xs leading-relaxed text-[#B0B0B0]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8A00]" />
              <span>{BUSINESS_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2 text-xs text-[#B0B0B0]">
              <Phone className="h-4 w-4 shrink-0 text-[#FF8A00]" />
              <span>
                Phone:{' '}
                <a href={BUSINESS_INFO.callHref} className="text-white hover:text-[#FF8A00]">
                  {BUSINESS_INFO.displayPhone}
                </a>{' '}
                / Alt:{' '}
                <a
                  href={BUSINESS_INFO.secondaryPhoneHref}
                  className="text-white hover:text-[#FF8A00]"
                >
                  {BUSINESS_INFO.secondaryPhoneDisplay}
                </a>
              </span>
            </p>
            <p className="flex items-center gap-2 text-xs text-[#B0B0B0]">
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
              <a
                href={BUSINESS_INFO.whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#25D366]"
              >
                WhatsApp: {BUSINESS_INFO.whatsappDisplay}
              </a>
            </p>
          </div>
        </div>

        {/* Follow Us Row */}
        <div className="mt-8 flex flex-wrap items-center justify-start gap-4 border-t border-white/10 pt-6">
          <p className="text-xs font-bold tracking-[0.2em] text-[#FF8A00] uppercase">
            Follow Us
          </p>
          <div className="flex items-center gap-3">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow PM Drive-In on Instagram"
              title="Instagram — @pmdrivein"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DD2A7B]/40 bg-[#DD2A7B]/10 transition-all duration-200 hover:scale-110 hover:border-[#DD2A7B] hover:bg-[#DD2A7B]/20"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={BUSINESS_INFO.whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with PM Drive-In on WhatsApp"
              title="WhatsApp — +91 95814 64133"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#25D366]/40 bg-[#25D366]/10 text-[#25D366] transition-all duration-200 hover:scale-110 hover:border-[#25D366] hover:bg-[#25D366]/20"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#8A8D93]">
          <p>© {currentYear} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p className="font-medium text-[#B0B0B0]">{BUSINESS_INFO.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
};
