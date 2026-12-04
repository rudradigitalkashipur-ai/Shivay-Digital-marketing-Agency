import React from 'react';
import { MessageCircle } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface WhatsAppFloatProps {
  t: TranslationBundle;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ t }) => {
  const encodedMessage = encodeURIComponent(t.whatsappFloat.prefillMessage);
  const href = `https://wa.me/917302451931?text=${encodedMessage}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloat.label}
      className="fixed bottom-18 right-4 lg:bottom-6 lg:right-6 z-30 inline-flex items-center gap-2 min-h-[48px] px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-lg shadow-emerald-950/20 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">{t.whatsappFloat.label}</span>
    </a>
  );
};
