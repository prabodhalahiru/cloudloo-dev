
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl animate-pulse-glow hover:scale-110 active:scale-90 transition-transform duration-300"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={32} />
      {/* Tooltip hint */}
      <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs font-bold py-2 px-4 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
        Talk to us!
      </span>
    </a>
  );
};

export default WhatsAppButton;
