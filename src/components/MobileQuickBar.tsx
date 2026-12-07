import React from 'react';
import { Phone, MessageCircle, MessageSquare } from 'lucide-react';
import { Language, LocalizedText } from '../data/productsData';

interface MobileQuickBarProps {
  lang: Language;
  onGoToContact: () => void;
}

const CALL_TEXT: LocalizedText = {
  tr: 'Hemen Ara',
  en: 'Call Now',
  de: 'Anrufen',
  bg: 'Обади се',
};

const CONTACT_TEXT: LocalizedText = {
  tr: 'Bize Ulaşın',
  en: 'Contact Us',
  de: 'Kontakt',
  bg: 'Контакти',
};

const MobileQuickBar: React.FC<MobileQuickBarProps> = ({ lang, onGoToContact }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-[#09090B]/[0.92] backdrop-blur-xl border-t border-[#C5A47E]/35 shadow-[0_-14px_38px_rgba(0,0,0,0.5)] px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E5C99B]/80 to-transparent"
      />
      <div className="grid grid-cols-3 gap-2">
        <a
          href="tel:+905358235885"
          className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white text-zinc-950 font-semibold text-xs whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] active:scale-[0.97] transition-transform"
        >
          <Phone className="w-3.5 h-3.5 text-[#9A743E] shrink-0" />
          <span>{CALL_TEXT[lang]}</span>
        </a>
        <a
          href="https://wa.me/905358235885?text=Merhaba%20Aslancan%20Tekstil,%20fiyat%20ve%20ürün%20bilgisi%20almak%20istiyorum."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white/[0.06] text-zinc-100 font-semibold text-xs border border-[#C5A47E]/35 shadow-[inset_0_1px_0_rgba(243,227,195,0.12)] whitespace-nowrap active:scale-[0.97] transition-transform"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#D4AF7A] shrink-0" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onGoToContact}
          className="luxury-shimmer flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-gold-metallic text-zinc-950 font-bold text-xs whitespace-nowrap shadow-[0_6px_20px_rgba(212,175,122,0.34),inset_0_1px_0_rgba(255,248,231,0.5)] active:scale-[0.97] transition-transform"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>{CONTACT_TEXT[lang]}</span>
        </button>
      </div>
    </div>
  );
};

export default MobileQuickBar;
