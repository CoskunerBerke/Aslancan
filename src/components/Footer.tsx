import React, { useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, ArrowUpRight, ArrowUp, MessageCircle } from 'lucide-react';
import AslancanLogo from './AslancanLogo';
import { Language, LocalizedText } from '../data/productsData';

interface FooterProps {
  lang: Language;
}

const FOOTER_BRAND: LocalizedText = {
  tr: 'ASLANCAN TEKSTİL — DENİZLİ',
  en: 'ASLANCAN TEXTILE — DENIZLI',
  de: 'ASLANCAN TEXTIL — DENIZLI',
  bg: 'АСЛАНДЖАН ТЕКСТИЛ — ДЕНИЗЛИ',
};

const FOOTER_ADDR: LocalizedText = {
  tr: 'Merkezefendi / Akçeşme 2612 Sokak No: 28/2 • Denizli',
  en: 'Merkezefendi / Akcesme 2612 St. No: 28/2 • Denizli',
  de: 'Merkezefendi / Akcesme 2612 Str. Nr. 28/2 • Denizli',
  bg: 'Меркезефенди / кв. Акчешме, ул. 2612 № 28/2 • Денизли',
};

const FOOTER_CONTACT_LABEL: LocalizedText = {
  tr: 'Yetkili:',
  en: 'Contact:',
  de: 'Ansprechpartner:',
  bg: 'Лице за контакт:',
};

const FOOTER_DESK_EYEBROW: LocalizedText = {
  tr: 'DOĞRUDAN DEPO & SİPARİŞ HATTI',
  en: 'DIRECT WAREHOUSE & ORDER LINE',
  de: 'DIREKTLAGER & BESTELLHOTLINE',
  bg: 'ДИРЕКТНА СКЛАДОВА И ПОРЪЧКОВА ЛИНИЯ',
};

const FOOTER_HOURS: LocalizedText = {
  tr: 'Pzt – Cmt: 08:30 – 18:00 • 81 İle Sevkiyat',
  en: 'Mon – Sat: 08:30 – 18:00 • 81-Province Shipping',
  de: 'Mo – Sa: 08:30 – 18:00 Uhr • Versand in 81 Provinzen',
  bg: 'Пон – Съб: 08:30 – 18:00 • Доставка в 81 области',
};

const FOOTER_RIGHTS: LocalizedText = {
  tr: 'Aslancan Tekstil Denizli. Tüm hakları saklıdır.',
  en: 'Aslancan Textile Denizli. All rights reserved.',
  de: 'Aslancan Textil Denizli. Alle Rechte vorbehalten.',
  bg: 'Асланджан Текстил Денизли. Всички права запазени.',
};

const COL_1_TITLE: LocalizedText = {
  tr: '01 • HAVLU & BORNOZ',
  en: '01 • TOWELS & BATHROBES',
  de: '01 • HANDTÜCHER & BADEMÄNTEL',
  bg: '01 • КЪРПИ И ХАЛАТИ',
};

const COL_2_TITLE: LocalizedText = {
  tr: '02 • EV TEKSTİLİ & SEKTÖRLER',
  en: '02 • HOME TEXTILE & SECTORS',
  de: '02 • HEIMTEXTILIEN & GEWERBE',
  bg: '02 • ДОМАШЕН ТЕКСТИЛ И БИЗНЕС',
};

const COL_3_TITLE: LocalizedText = {
  tr: '03 • DENİZLİ REHBERLERİ',
  en: '03 • DENIZLI GUIDES',
  de: '03 • DENIZLI RATGEBER',
  bg: '03 • РЪКОВОДСТВА ДЕНИЗЛИ',
};

const TAG_1: LocalizedText = {
  tr: '1. 2. 3. KALİTE',
  en: '1ST, 2ND, 3RD GRADE',
  de: '1., 2. & 3. WAHL',
  bg: '1, 2, 3 КАЧЕСТВО',
};

const TAG_2: LocalizedText = {
  tr: 'TOPTAN & PERAKENDE',
  en: 'WHOLESALE & RETAIL',
  de: 'GROSS- & EINZELHANDEL',
  bg: 'НА ЕДРО И ДРЕБНО',
};

const TAG_3: LocalizedText = {
  tr: '81 İLDE TESLİMAT',
  en: '81-PROVINCE DELIVERY',
  de: 'VERSAND IN 81 PROVINZEN',
  bg: 'ДОСТАВКА В 81 ОБЛАСТИ',
};

const BACK_TO_TOP: LocalizedText = {
  tr: 'Yukarı Çık',
  en: 'Back to Top',
  de: 'Nach oben',
  bg: 'Нагоре',
};

const MAP_LINK_LABEL: LocalizedText = {
  tr: 'Konum',
  en: 'Directions',
  de: 'Standort',
  bg: 'Локация',
};

const MONUMENT_SUB: LocalizedText = {
  tr: 'DENİZLİ • MERKEZEFENDİ • TOPTAN & PERAKENDE TEKSTİL MERKEZİ',
  en: 'DENIZLI • MERKEZEFENDI • WHOLESALE & RETAIL TEXTILE CENTER',
  de: 'DENIZLI • MERKEZEFENDI • GROSS- & EINZELHANDEL TEXTILZENTRUM',
  bg: 'ДЕНИЗЛИ • МЕРКЕЗЕФЕНДИ • ТЕКСТИЛЕН ЦЕНТЪР НА ЕДРО И ДРЕБНО',
};

const COL_1_LINKS = [
  { href: '/denizli-toptan-havlu.html', label: 'Denizli Toptan Havlu (1. 2. 3. Kalite)' },
  { href: '/denizli-ev-havlusu-toptan.html', label: 'Denizli Ev Havlusu Toptan & Çeyizlik' },
  { href: '/denizli-otel-havlusu.html', label: 'Denizli Otel Havlusu (20/2 Ring & 16/1)' },
  { href: '/denizli-toptan-bornoz.html', label: 'Denizli Toptan Bornoz & Bornoz Takımı' },
  { href: '/denizli-cocuk-bornozu-toptan.html', label: 'Toptan Çocuk Bornozu (2–14 Yaş)' },
  { href: '/denizli-kiloluk-stok-havlu.html', label: 'Denizli Kilo ile Havlu & Kiloluk Stok' },
];

const COL_2_LINKS = [
  {
    href: '/denizli-nevresim-takimi-carsaf.html',
    label: 'Nevresim Takımı, Çarşaf & Kumaş',
  },
  {
    href: '/denizli-sivi-gecirmez-alez-toptan.html',
    label: 'Sıvı Geçirmez Yatak Koruyucu Alez Toptan',
  },
  {
    href: '/denizli-banyo-paspasi-sivi-gecirmez-alez.html',
    label: 'Ayak İzli Banyo Paspası & Alez',
  },
  {
    href: '/kuafor-berber-spor-salonu-havlusu.html',
    label: 'Spor Salonu, Kuaför & Berber Havlusu',
  },
  {
    href: '/denizli-hamam-spa-plaj-havlusu.html',
    label: 'Hamam, Spa, Masaj & Plaj Havlusu',
  },
  {
    href: '/denizli-ev-tekstili-masa-ortusu.html',
    label: 'Toptan Ev Tekstili Denizli & Masa Örtüsü',
  },
];

const COL_3_LINKS = [
  { href: '/denizli-tekstil-toptancilari.html', label: 'Denizli Tekstil Toptancıları (Akçeşme)' },
  { href: '/denizli-toptan-havlu-fiyatlari-2026.html', label: '2026 Denizli Havlu Bornoz Fiyatları' },
  {
    href: '/denizlide-ucuz-havlu-bornoz-nereden-alinir.html',
    label: 'Denizli’de Ucuz Havlu & Bornoz Alımı',
  },
  { href: '/denizli-ceyiz-toptancilari.html', label: 'Denizli Çeyiz Toptancıları' },
  { href: '/50x90-70x140-havlu-gsm-rehberi.html', label: '50x90 & 70x140 Havlu GSM Rehberi' },
  {
    href: '/antalya-mugla-izmir-otel-tekstili.html',
    label: 'Antalya, Muğla & İzmir Otel Tekstili',
  },
];

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkStageRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRiseRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let frameId = 0;

    const updateRise = () => {
      frameId = 0;
      const footer = footerRef.current;
      const riseEl = wordmarkRiseRef.current;
      if (!footer || !riseEl) return;

      const rect = footer.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.max(220, Math.min(rect.height * 0.78, vh * 0.75));
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / span));
      const translateY = (1 - progress) * 44;
      const scale = 0.955 + progress * 0.045;
      riseEl.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    };

    const scheduleRise = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateRise);
      }
    };

    updateRise();
    window.addEventListener('scroll', scheduleRise, { passive: true });
    window.addEventListener('resize', scheduleRise, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleRise);
      window.removeEventListener('resize', scheduleRise);
    };
  }, []);

  const handleFooterMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const footer = footerRef.current;
    if (footer) {
      const fRect = footer.getBoundingClientRect();
      footer.style.setProperty('--fbgx', `${(e.clientX - fRect.left).toFixed(1)}px`);
      footer.style.setProperty('--fbgy', `${(e.clientY - fRect.top).toFixed(1)}px`);
      footer.style.setProperty('--fbgspot', '1');
    }
    const stage = wordmarkStageRef.current;
    if (stage) {
      const wRect = stage.getBoundingClientRect();
      stage.style.setProperty('--fmx', `${(e.clientX - wRect.left).toFixed(1)}px`);
      stage.style.setProperty('--fmy', `${(e.clientY - wRect.top).toFixed(1)}px`);
      stage.style.setProperty('--fspot', '1');
    }
  };

  const handleFooterMouseLeave = () => {
    const footer = footerRef.current;
    if (footer) footer.style.setProperty('--fbgspot', '0');
    const stage = wordmarkStageRef.current;
    if (stage) stage.style.setProperty('--fspot', '0');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleFooterMouseMove}
      onMouseLeave={handleFooterMouseLeave}
      style={
        {
          '--fbgx': '50%',
          '--fbgy': '80%',
          '--fbgspot': 0,
        } as React.CSSProperties
      }
      className="relative bg-[#09090B] text-zinc-400 pt-14 sm:pt-20 pb-24 sm:pb-10 overflow-hidden"
    >
      {/* Sharp Champagne-Gold Top Hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 divider-gold-hairline"
      />

      {/* Faint Architectural Grid + Ambient Cursor Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212, 175, 122, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 122, 0.035) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.18) 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.18) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: 'var(--fbgspot)',
          background:
            'radial-gradient(560px circle at var(--fbgx) var(--fbgy), rgba(212, 175, 122, 0.075), transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Band 1: Clean Airy Brand & Direct Line Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 sm:pb-12 border-b border-white/10">
          <div className="flex items-center gap-4">
            <AslancanLogo className="w-12 h-12 shrink-0" />
            <div>
              <span className="block font-brand text-white font-bold text-sm sm:text-base tracking-[0.16em]">
                {FOOTER_BRAND[lang]}
              </span>
              <span className="mt-1 inline-flex items-start gap-1.5 text-xs text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF7A] shrink-0 mt-0.5" />
                <span>{FOOTER_ADDR[lang]}</span>
              </span>
              <p className="mt-1 text-xs text-zinc-500">{FOOTER_HOURS[lang]}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 lg:border-l lg:border-[#C5A47E]/20 lg:pl-8">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-[#D4AF7A]">
                {FOOTER_DESK_EYEBROW[lang]}
              </span>
              <a
                href="tel:+905358235885"
                className="mt-1 inline-flex items-center gap-2 font-luxury text-2xl sm:text-3xl font-bold text-white hover:text-[#E5C99B] transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-5 h-5 text-[#D4AF7A] shrink-0" />
                <span>0535 823 58 85</span>
              </a>
              <p className="mt-1 text-xs text-zinc-400">
                {FOOTER_CONTACT_LABEL[lang]} <strong className="text-zinc-200 font-semibold">Yusuf Aslancan</strong>{' '}
                <span className="text-[#C5A47E]/60 mx-1">•</span>
                <a
                  href="mailto:yaslancan027@gmail.com"
                  className="inline-flex items-center gap-1 hover:text-[#E5C99B] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D4AF7A] shrink-0" />
                  <span>yaslancan027@gmail.com</span>
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href="https://wa.me/905358235885?text=Merhaba%20Aslancan%20Tekstil,%20toptan%20ve%20perakende%20fiyat%20listesi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-[#D4AF7A] text-zinc-200 hover:text-zinc-950 border border-[#C5A47E]/35 hover:border-[#D4AF7A] text-xs font-semibold transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D4AF7A] group-hover:text-zinc-950 shrink-0 transition-colors" />
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href="https://maps.google.com/?q=Ak%C3%A7e%C5%9Fme+Mahallesi+2612+Sokak+No+28+Merkezefendi+Denizli"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 text-zinc-200 hover:text-white border border-white/10 hover:border-[#C5A47E]/40 text-xs font-semibold transition-all whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D4AF7A] shrink-0" />
                <span>{MAP_LINK_LABEL[lang]}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Band 2: Airy 3-Column Hairline Sitemap (All 18 Exact SEO Hub Links) */}
        <div className="py-10 sm:py-12 border-b border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            <nav aria-label="Havlu ve Bornoz Grupları" className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#C5A47E]/25 pb-3">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF7A] tabular-nums">
                  {COL_1_TITLE[lang]}
                </h3>
                <span className="text-[10px] font-semibold tabular-nums text-zinc-500">06</span>
              </div>
              <ul className="divide-y divide-white/[0.06] text-xs sm:text-[13px] text-zinc-300">
                {COL_1_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="group flex items-center justify-between gap-3 py-2.5 hover:text-[#F3E3C3] hover:pl-1.5 transition-all duration-200"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF7A] opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Ev Tekstili ve Özel Sektör Ürünleri" className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#C5A47E]/25 pb-3">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF7A] tabular-nums">
                  {COL_2_TITLE[lang]}
                </h3>
                <span className="text-[10px] font-semibold tabular-nums text-zinc-500">06</span>
              </div>
              <ul className="divide-y divide-white/[0.06] text-xs sm:text-[13px] text-zinc-300">
                {COL_2_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="group flex items-center justify-between gap-3 py-2.5 hover:text-[#F3E3C3] hover:pl-1.5 transition-all duration-200"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF7A] opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Denizli Alım ve Fiyat Rehberleri" className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#C5A47E]/25 pb-3">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF7A] tabular-nums">
                  {COL_3_TITLE[lang]}
                </h3>
                <span className="text-[10px] font-semibold tabular-nums text-zinc-500">06</span>
              </div>
              <ul className="divide-y divide-white/[0.06] text-xs sm:text-[13px] text-zinc-300">
                {COL_3_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="group flex items-center justify-between gap-3 py-2.5 hover:text-[#F3E3C3] hover:pl-1.5 transition-all duration-200"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF7A] opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Band 3: Copyright, Credentials & Back to Top */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {FOOTER_RIGHTS[lang]}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-wider text-zinc-400">
            <span>{TAG_1[lang]}</span>
            <span className="text-[#C5A47E]/60">•</span>
            <span>{TAG_2[lang]}</span>
            <span className="text-[#C5A47E]/60">•</span>
            <span>{TAG_3[lang]}</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 hover:text-[#E5C99B] transition-colors whitespace-nowrap"
          >
            <span>{BACK_TO_TOP[lang]}</span>
            <span className="relative w-3.5 h-3.5 overflow-hidden">
              <ArrowUp className="w-3.5 h-3.5 text-[#D4AF7A] transition-transform duration-300 group-hover:-translate-y-4" />
              <ArrowUp
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#FFF3D6] absolute inset-0 translate-y-4 transition-transform duration-300 group-hover:translate-y-0"
              />
            </span>
          </button>
        </div>

        {/* Band 4: Kinetic Scroll-Rising + Mouse-Reactive Gold Shimmer Monumental Wordmark */}
        <div
          ref={wordmarkStageRef}
          aria-hidden="true"
          style={
            {
              '--fmx': '50%',
              '--fmy': '50%',
              '--fspot': 0,
            } as React.CSSProperties
          }
          className="pt-6 sm:pt-8 pb-2 border-t border-[#C5A47E]/15 select-none pointer-events-none text-center overflow-hidden"
        >
          <div
            ref={wordmarkRiseRef}
            className="relative inline-block will-change-transform"
            style={{ transform: 'translate3d(0, 0, 0) scale(1)' }}
          >
            {/* Base Etched Architectural Wordmark */}
            <p
              className="font-brand font-bold uppercase tracking-[0.12em] leading-[0.86] whitespace-nowrap"
              style={{
                fontSize: 'clamp(2.4rem, 11.5vw, 10.75rem)',
                backgroundImage:
                  'linear-gradient(180deg, rgba(212, 175, 122, 0.24) 0%, rgba(197, 164, 126, 0.1) 58%, rgba(255, 255, 255, 0.02) 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              ASLANCAN
            </p>

            {/* Live Mouse-Reactive Liquid Metallic Gold Spotlight Layer */}
            <p
              className="font-brand font-bold uppercase tracking-[0.12em] leading-[0.86] whitespace-nowrap absolute inset-0 transition-opacity duration-300"
              style={{
                fontSize: 'clamp(2.4rem, 11.5vw, 10.75rem)',
                opacity: 'var(--fspot)',
                backgroundImage:
                  'linear-gradient(180deg, #FFF7E6 0%, #E5C99B 48%, #9A743E 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                maskImage:
                  'radial-gradient(320px circle at var(--fmx) var(--fmy), rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 74%)',
                WebkitMaskImage:
                  'radial-gradient(320px circle at var(--fmx) var(--fmy), rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 74%)',
              }}
            >
              ASLANCAN
            </p>
          </div>
          <p className="mt-3 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.34em] sm:tracking-[0.42em] text-[#C5A47E]/35">
            {MONUMENT_SUB[lang]}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
