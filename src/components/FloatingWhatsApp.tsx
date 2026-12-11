import React from 'react';
import { BUSINESS_INFO } from '../data/defaults';
import { WhatsAppIcon } from './SocialIcons';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={BUSINESS_INFO.whatsappChatUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with PM Drive-In"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-[#090B0D] shadow-xl shadow-[#25D366]/30 transition-all duration-200 hover:scale-105 hover:brightness-110"
    >
      <WhatsAppIcon className="h-5 w-5 text-[#090B0D]" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
};
