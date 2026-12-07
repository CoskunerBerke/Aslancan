import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Phone, MessageSquare, Menu, X, Globe, ChevronDown, Check } from 'lucide-react';
import AslancanLogo from './AslancanLogo';
import { Language, LANGUAGE_OPTIONS, LocalizedText } from '../data/productsData';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onGoToContact: () => void;
}

const BRAND_SUBTITLE: LocalizedText = {
  tr: 'DENİZLİ TEKSTİL',
  en: 'DENIZLI TEXTILE',
  de: 'DENIZLI TEXTIL',
  bg: 'ДЕНИЗЛИ ТЕКСТИЛ',
};

const CONTACT_BTN_TEXT: LocalizedText = {
  tr: 'Bize Ulaşın',
  en: 'Contact Us',
  de: 'Kontakt',
  bg: 'Контакти',
};

const MOBILE_CTA_LONG: LocalizedText = {
  tr: 'Bize Ulaşın & Fiyat Alın',
  en: 'Contact Us & Get Quote',
  de: 'Kontakt & Preisangebot',
  bg: 'Свържете се с нас за оферта',
};

const LANG_CARD_HEADER: LocalizedText = {
  tr: 'DİL SEÇİMİ',
  en: 'SELECT LANGUAGE',
  de: 'SPRACHE WÄHLEN',
  bg: 'ИЗБОР НА ЕЗИК',
};

const LANG_COUNT_LABEL: LocalizedText = {
  tr: '4 Dil',
  en: '4 Langs',
  de: '4 Sprachen',
  bg: '4 Езика',
};

const NAV_ITEMS: { href: string; label: LocalizedText }[] = [
  {
    href: '#kurumsal',
    label: { tr: 'Hakkımızda', en: 'About', de: 'Über uns', bg: 'За нас' },
  },
  {
    href: '#urunler',
    label: { tr: 'Ürünler', en: 'Products', de: 'Produkte', bg: 'Продукти' },
  },
  {
    href: '#yorumlar',
    label: { tr: 'Yorumlar', en: 'Reviews', de: 'Bewertungen', bg: 'Отзиви' },
  },
  {
    href: '#galeri',
    label: { tr: 'Galeri', en: 'Gallery', de: 'Galerie', bg: 'Галерия' },
  },
  {
    href: '#iletisim',
    label: { tr: 'İletişim', en: 'Contact', de: 'Kontakt', bg: 'Контакти' },
  },
];

const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onGoToContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const currentLangObj =
    LANGUAGE_OPTIONS.find((item) => item.code === lang) || LANGUAGE_OPTIONS[0];

  const syncPillToHref = useCallback((targetHref: string | null) => {
    if (!targetHref) {
      setPillStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const anchor = linkRefs.current[targetHref];
    if (!anchor) {
      setPillStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    setPillStyle({
      left: anchor.offsetLeft,
      width: anchor.offsetWidth,
      visible: true,
    });
  }, []);

  useEffect(() => {
    const target = hoveredHref ?? (activeSection || null);
    syncPillToHref(target);
  }, [hoveredHref, activeSection, lang, scrolled, syncPillToHref]);

  useEffect(() => {
    const handleResize = () => {
      const target = hoveredHref ?? (activeSection || null);
      syncPillToHref(target);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [hoveredHref, activeSection, syncPillToHref]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      if (y < 140) {
        setActiveSection('');
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-32% 0px -56% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelectLanguage = (code: Language) => {
    onToggleLang(code);
    setLangDropdownOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        scrolled ? 'lg:pt-3 lg:px-4' : 'pt-0 px-0'
      }`}
    >
      <div
        className={`relative mx-auto transition-all duration-500 ease-out ${
          scrolled
            ? 'max-w-full lg:max-w-[1180px] lg:rounded-2xl bg-[#09090B]/[0.94] backdrop-blur-2xl border-b lg:border-b-0 border-[#C5A47E]/30 lg:ring-1 lg:ring-[#C5A47E]/35 shadow-[0_24px_60px_rgba(0,0,0,0.62)] py-2.5 sm:py-3'
            : 'max-w-full bg-[#09090B]/80 backdrop-blur-md border-b border-white/10 py-3.5 sm:py-4'
        }`}
      >
        {/* Top Specular Champagne-Gold Architectural Hairline */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 inset-x-4 lg:inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#F3E3C3]/75 to-transparent transition-opacity duration-500 ${
            scrolled ? 'opacity-100' : 'opacity-45'
          }`}
        />

        <div
          className={`mx-auto transition-all duration-500 ${
            scrolled ? 'px-4 sm:px-5 xl:px-7' : 'max-w-7xl px-4 sm:px-6 lg:px-8'
          }`}
        >
          <div className="flex items-center justify-between gap-2 sm:gap-3 lg:gap-4">
            {/* Left: Real AT Monogram Logo & Brand Name (shrink-0 & whitespace-nowrap) */}
            <a
              href="#"
              aria-label="Aslancan Tekstil Denizli"
              className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
            >
              <AslancanLogo
                className={`shrink-0 transition-all duration-300 group-hover:scale-105 ${
                  scrolled ? 'w-9 h-9 xl:w-10 xl:h-10' : 'w-9 h-9 sm:w-10 sm:h-10 xl:w-11 xl:h-11'
                }`}
              />
              <div className="whitespace-nowrap">
                <span className="block font-brand text-white font-bold text-[15px] sm:text-base xl:text-lg tracking-[0.12em] sm:tracking-[0.15em] leading-none">
                  ASLANCAN
                </span>
                <span className="block text-gold-metallic text-[9px] sm:text-[10px] font-semibold tracking-[0.18em] sm:tracking-[0.24em] uppercase mt-1">
                  {BRAND_SUBTITLE[lang]}
                </span>
              </div>
            </a>

            {/* Center: Single-Line Navigation with Sliding Champagne-Gold Glass Pill Indicator */}
            <nav
              aria-label="Ana Menü"
              onMouseLeave={() => setHoveredHref(null)}
              className="relative hidden lg:flex items-center gap-1 xl:gap-1.5 shrink-0"
            >
              {/* Physically Gliding Champagne-Gold Glass Pill */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-lg bg-[#D4AF7A]/15 border border-[#D4AF7A]/40 shadow-[inset_0_1px_0_rgba(255,246,229,0.28)] transition-all duration-300 ease-out"
                style={{
                  transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                  width: `${pillStyle.width}px`,
                  opacity: pillStyle.visible ? 1 : 0,
                }}
              />

              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href;
                const isHovered = hoveredHref === item.href;
                const isHighlighted = isHovered || (!hoveredHref && isActive);
                return (
                  <a
                    key={item.href}
                    ref={(el) => {
                      linkRefs.current[item.href] = el;
                    }}
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onFocus={() => setHoveredHref(item.href)}
                    onBlur={() => setHoveredHref(null)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative z-10 px-2.5 xl:px-3.5 py-1.5 rounded-lg text-[13px] xl:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 tracking-wide ${
                      isHighlighted ? 'text-[#F3E3C3]' : 'text-zinc-200 hover:text-[#F3E3C3]'
                    }`}
                  >
                    {item.label[lang]}
                  </a>
                );
              })}
            </nav>

            {/* Right: Language Dropdown Card + Phone + Contact CTA */}
            <div className="flex items-center gap-1.5 sm:gap-2 xl:gap-2.5 shrink-0">
              <div ref={dropdownRef} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setLangDropdownOpen((prev) => !prev)}
                  aria-expanded={langDropdownOpen}
                  aria-haspopup="listbox"
                  className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 rounded-lg border border-[#C5A47E]/40 bg-zinc-900/90 hover:bg-zinc-800 hover:border-[#D4AF7A]/70 text-white text-xs xl:text-sm font-semibold transition-all whitespace-nowrap shrink-0"
                >
                  <Globe className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#D4AF7A] shrink-0" />
                  <span className="font-bold text-[#E5C99B]">{currentLangObj.shortLabel}</span>
                  <span className="hidden xl:inline text-zinc-200">{currentLangObj.nativeName}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#D4AF7A] transition-transform duration-200 shrink-0 ${
                      langDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {langDropdownOpen && (
                  <div
                    role="listbox"
                    className="animate-modal-in absolute right-0 top-full mt-2 w-56 rounded-xl bg-[#09090B] border border-[#C5A47E]/50 shadow-[0_24px_60px_rgba(0,0,0,0.88)] p-2 z-50"
                  >
                    <div className="px-3 py-1.5 border-b border-white/10 mb-1 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF7A]">
                        {LANG_CARD_HEADER[lang]}
                      </span>
                      <span className="text-[10px] text-zinc-400">{LANG_COUNT_LABEL[lang]}</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      {LANGUAGE_OPTIONS.map((option) => {
                        const isSelected = option.code === lang;
                        return (
                          <button
                            key={option.code}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => handleSelectLanguage(option.code)}
                            className={`w-full px-3 py-2.5 rounded-lg text-left flex items-center justify-between transition-all ${
                              isSelected
                                ? 'bg-gold-metallic text-zinc-950 font-bold shadow-sm'
                                : 'text-zinc-200 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`inline-flex items-center justify-center w-7 h-6 rounded text-[11px] font-extrabold tracking-wider ${
                                  isSelected
                                    ? 'bg-zinc-950 text-[#E5C99B]'
                                    : 'bg-zinc-800 text-[#D4AF7A] border border-white/10'
                                }`}
                              >
                                {option.shortLabel}
                              </span>
                              <div>
                                <span className="block text-xs sm:text-sm leading-tight">
                                  {option.nativeName}
                                </span>
                                <span
                                  className={`block text-[10px] leading-tight mt-0.5 ${
                                    isSelected ? 'text-zinc-800' : 'text-zinc-400'
                                  }`}
                                >
                                  {option.countryLabel}
                                </span>
                              </div>
                            </div>
                            {isSelected && <Check className="w-4 h-4 text-zinc-950 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <a
                href="tel:+905358235885"
                className="hidden md:inline-flex items-center gap-1.5 xl:gap-2 px-2.5 xl:px-3.5 py-2 rounded-lg text-white hover:bg-white/10 hover:border-[#C5A47E]/45 text-xs xl:text-sm font-semibold transition-all whitespace-nowrap shrink-0 border border-white/15"
              >
                <Phone className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#D4AF7A] shrink-0" />
                <span className="tabular-nums-editorial">0535 823 58 85</span>
              </a>

              <button
                type="button"
                onClick={onGoToContact}
                className="luxury-shimmer hidden sm:inline-flex items-center gap-1.5 xl:gap-2 px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-lg bg-gold-metallic text-zinc-950 text-xs xl:text-sm font-bold transition-all whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(212,175,122,0.28)]"
              >
                <MessageSquare className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
                <span>{CONTACT_BTN_TEXT[lang]}</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden p-2 rounded-lg text-zinc-200 hover:text-white hover:bg-white/10 border border-white/10 shrink-0"
                aria-label="Menü"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 pt-3 pb-4 border-t border-[#C5A47E]/25 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-2.5 px-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#E5C99B] bg-white/5'
                        : 'text-zinc-200 hover:text-[#E5C99B] hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label[lang]}</span>
                    <span className="text-[#D4AF7A]/70 text-xs">→</span>
                  </a>
                );
              })}
              <div className="pt-3 flex flex-col sm:flex-row gap-2.5">
                <a
                  href="tel:+905358235885"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-semibold whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#D4AF7A] shrink-0" />
                  <span>0535 823 58 85</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onGoToContact();
                  }}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gold-metallic text-zinc-950 text-sm font-bold whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>{MOBILE_CTA_LONG[lang]}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
