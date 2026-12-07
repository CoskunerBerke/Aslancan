import React, { useEffect, useRef, useCallback } from 'react';
import { Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { Language, LocalizedText } from '../data/productsData';
import { useTiltSpotlight, useMagnetic, useScrollScrub } from '../hooks/useKineticEffects';
import { CottonLoom3D } from './LuxuryIcons3D';

interface HeroProps {
  lang: Language;
  onGoToContact: () => void;
}

const MARQUEE_BY_LANG: Record<Language, string[]> = {
  tr: [
    '1. 2. 3. KALİTE HAVLU & BORNOZ',
    '50x90 • 70x140 • 90x150 OTEL & EV HAVLUSU',
    'YETİŞKİN (S–XXL) & ÇOCUK BORNOZU',
    'SATEN & RANFORCE NEVRESİM • ALEZ • PASPAS',
    'KİLOLUK STOK HAVLU • 81 İLE AYNI GÜN SEVKİYAT',
  ],
  en: [
    '1ST, 2ND & 3RD QUALITY TOWELS & BATHROBES',
    '50x90 • 70x140 • 90x150 HOTEL & HOME TOWELS',
    'ADULT (S–XXL) & KIDS BATHROBES',
    'SATEEN & RANFORCE BEDDING • PROTECTORS • MATS',
    'PER-KILO STOCK TOWELS • 81-PROVINCE DISPATCH',
  ],
  de: [
    '1., 2. & 3. QUALITÄT HANDTÜCHER & BADEMÄNTEL',
    '50x90 • 70x140 • 90x150 HOTEL- & HAUSHANDTÜCHER',
    'ERWACHSENEN- (S–XXL) & KINDERBADEMÄNTEL',
    'SATIN- & RANFORCE-BETTWÄSCHE • SCHONER • MATTEN',
    'KILOWARE AB LAGER • LANDESWEITER VERSAND',
  ],
  bg: [
    '1-ВО, 2-РО И 3-ТО КАЧЕСТВО КЪРПИ И ХАЛАТИ',
    '50x90 • 70x140 • 90x150 ХОТЕЛСКИ И ДОМАШНИ КЪРПИ',
    'ХАЛАТИ ЗА ВЪЗРАСТНИ (S–XXL) И ДЕЦА',
    'СПАЛНО БЕЛЬО • ПРОТЕКТОРИ • ПОСТЕЛКИ',
    'СТОКОВИ КЪРПИ НА КГ • ДОСТАВКА В 81 ОБЛАСТИ',
  ],
};

const HERO_EYEBROW: LocalizedText = {
  tr: 'ASLANCAN TEKSTİL • DENİZLİ MERKEZ DEPO',
  en: 'ASLANCAN TEXTILE • DENIZLI CENTRAL WAREHOUSE',
  de: 'ASLANCAN TEXTIL • ZENTRALLAGER DENIZLI',
  bg: 'АСЛАНДЖАН ТЕКСТИЛ • ЦЕНТРАЛЕН СКЛАД ДЕНИЗЛИ',
};

const HERO_SUBTITLE: LocalizedText = {
  tr: 'Denizli merkez depodan 1. 2. 3. kalite toptan & perakende tekstil — 81 ile aynı gün sevkiyat.',
  en: '1st, 2nd & 3rd quality wholesale and retail textiles direct from Denizli — same-day dispatch.',
  de: 'Textilien in 1., 2. & 3. Qualität direkt ab Lager Denizli — Groß- & Einzelhandel mit Tagesversand.',
  bg: 'Текстил 1-во, 2-ро и 3-то качество директно от Денизли — на едро и дребно с ежедневна доставка.',
};

const HERO_EXPLORE_BTN: LocalizedText = {
  tr: 'Ürünleri İncele',
  en: 'Explore Products',
  de: 'Produkte ansehen',
  bg: 'Разгледайте продуктите',
};

const HERO_CONTACT_BTN: LocalizedText = {
  tr: 'Bize Ulaşın',
  en: 'Contact Us',
  de: 'Kontakt',
  bg: 'Свържете се с нас',
};

const STAGE_LABEL: LocalizedText = {
  tr: 'MERKEZEFENDİ / AKÇEŞME',
  en: 'DENIZLI STUDIO STOCK',
  de: 'DENIZLI LAGERBESTAND',
  bg: 'СКЛАД ДЕНИЗЛИ',
};

const STAGE_STATS: { value: LocalizedText; label: LocalizedText }[] = [
  {
    value: { tr: '1. 2. 3.', en: '1st–3rd', de: '1.–3.', bg: '1–3' },
    label: { tr: 'Kalite', en: 'Grades', de: 'Qualität', bg: 'Качество' },
  },
  {
    value: { tr: '81 İl', en: '81 Prov.', de: '81 Prov.', bg: '81 Обл.' },
    label: { tr: 'Ambar', en: 'Freight', de: 'Versand', bg: 'Доставка' },
  },
  {
    value: { tr: '%100', en: '100%', de: '100%', bg: '100%' },
    label: { tr: 'Pamuk', en: 'Cotton', de: 'Baumwolle', bg: 'Памук' },
  },
];

const SCROLL_CUE_LABEL: LocalizedText = {
  tr: 'Keşfet',
  en: 'Scroll',
  de: 'Entdecken',
  bg: 'Разгледай',
};

const Hero: React.FC<HeroProps> = ({ lang, onGoToContact }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoLayerRef = useRef<HTMLDivElement | null>(null);
  const foregroundRef = useRef<HTMLDivElement | null>(null);

  const marqueeList = MARQUEE_BY_LANG[lang];

  const { ref: stageRef, tiltHandlers: stageTiltHandlers } = useTiltSpotlight<HTMLDivElement>(6);
  const { ref: ctaPrimaryRef, magneticHandlers: ctaPrimaryMag } = useMagnetic<HTMLAnchorElement>(0.24, 9);
  const { ref: ctaContactRef, magneticHandlers: ctaContactMag } = useMagnetic<HTMLButtonElement>(0.22, 8);
  const { ref: ctaPhoneRef, magneticHandlers: ctaPhoneMag } = useMagnetic<HTMLAnchorElement>(0.2, 7);

  // Scroll-scrubbed parallax: desktop-only so mobile touch scrolling stays 60/120fps over live video
  const handleHeroParallax = useCallback((_el: HTMLElement, _progress: number, scrollY: number) => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    const vh = window.innerHeight || 900;
    const ratio = Math.max(0, Math.min(1, scrollY / vh));
    if (videoLayerRef.current) {
      const scale = 1.03 + ratio * 0.09;
      const translateY = ratio * 64;
      videoLayerRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    }
    if (foregroundRef.current) {
      const liftY = -(ratio * 28);
      foregroundRef.current.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0)`;
    }
  }, []);

  const heroSectionRef = useScrollScrub<HTMLElement>(handleHeroParallax);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = true;
      vid.play().catch(() => {});
    }
  }, []);

  return (
    <section
      ref={heroSectionRef}
      className="relative min-h-[90vh] flex flex-col justify-between bg-[#09090B] pt-24 sm:pt-28 overflow-hidden"
    >
      {/* Scroll-Scrubbed Textile Weaving Loom Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          ref={videoLayerRef}
          className="w-full h-full lg:will-change-transform"
          style={{ transform: 'translate3d(0, 0, 0) scale(1.03)' }}
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            disableRemotePlayback
            preload="metadata"
            poster="/images/textile-poster.jpg"
            className="w-full h-full object-cover object-center"
          >
            <source src="/videos/textile-hero.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/[0.82] to-[#09090B]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/65" />
        {/* Supahero-inspired faint 48px Architectural Hairline Grid */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-grid" />
        {/* Zero-GPU-Blur Ambient Gold Radial Glows (60/120fps on all phones & tablets) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full animate-luxury-aura"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 175, 122, 0.16) 0%, rgba(212, 175, 122, 0.04) 45%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-4 w-[480px] h-[480px] rounded-full animate-luxury-aura"
          style={{
            background:
              'radial-gradient(circle, rgba(197, 164, 126, 0.14) 0%, rgba(197, 164, 126, 0.03) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* Main Content: Clean Breathable 7/5 Editorial & 3D Showcase Split */}
      <div
        ref={foregroundRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8 sm:py-12 lg:py-14 lg:will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
          {/* Left 7 Columns: Verbatim Headline, Crisp 1-Line Subtitle & Magnetic CTAs */}
          <div className="lg:col-span-7 animate-editorial-in">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-[1.5px] bg-gradient-to-r from-[#D4AF7A] to-[#FFF6E5] shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-gold-metallic">
                {HERO_EYEBROW[lang]}
              </span>
            </div>

            {lang === 'tr' && (
              <h1 className="font-luxury text-3xl sm:text-5xl xl:text-[56px] font-bold text-white tracking-tight leading-[1.12] sm:leading-[1.08] mb-5 drop-shadow-sm">
                Denizli’den Toptan & Perakende{' '}
                <span className="italic font-normal text-gold-metallic">
                  Havlu, Bornoz, Nevresim, Paspas ve Alez.
                </span>
              </h1>
            )}
            {lang === 'en' && (
              <h1 className="font-luxury text-3xl sm:text-5xl xl:text-[56px] font-bold text-white tracking-tight leading-[1.12] sm:leading-[1.08] mb-5 drop-shadow-sm">
                Wholesale & Retail{' '}
                <span className="italic font-normal text-gold-metallic">
                  Towels, Bathrobes, Bedding, Bath Mats & Protectors.
                </span>
              </h1>
            )}
            {lang === 'de' && (
              <h1 className="font-luxury text-3xl sm:text-5xl xl:text-[54px] font-bold text-white tracking-tight leading-[1.12] sm:leading-[1.08] mb-5 drop-shadow-sm">
                Groß- & Einzelhandel für{' '}
                <span className="italic font-normal text-gold-metallic">
                  Handtücher, Bademäntel, Bettwäsche, Matten & Schoner.
                </span>
              </h1>
            )}
            {lang === 'bg' && (
              <h1 className="font-luxury text-3xl sm:text-5xl xl:text-[52px] font-bold text-white tracking-tight leading-[1.14] sm:leading-[1.1] mb-5 drop-shadow-sm">
                Търговия на едро и дребно с{' '}
                <span className="italic font-normal text-gold-metallic">
                  кърпи, халати, спално бельо, постелки и протектори.
                </span>
              </h1>
            )}

            {/* Single Punchy Breathable Subtitle Line */}
            <p className="text-sm sm:text-base xl:text-lg text-zinc-200 leading-relaxed mb-8 sm:mb-9 max-w-xl font-normal">
              {HERO_SUBTITLE[lang]}
            </p>

            {/* 3 Magnetic CTA Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <a
                ref={ctaPrimaryRef}
                {...ctaPrimaryMag}
                href="#urunler"
                className="magnetic-btn luxury-shimmer group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-lg bg-gold-metallic text-zinc-950 font-bold text-sm sm:text-[15px] shadow-[0_14px_35px_rgba(212,175,122,0.32)] whitespace-nowrap shrink-0"
              >
                <span>{HERO_EXPLORE_BTN[lang]}</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button
                ref={ctaContactRef}
                {...ctaContactMag}
                type="button"
                onClick={onGoToContact}
                className="magnetic-btn inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-lg bg-white hover:bg-zinc-100 text-zinc-950 font-bold text-sm sm:text-[15px] shadow-lg whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-[#9A743E] shrink-0" />
                <span>{HERO_CONTACT_BTN[lang]}</span>
              </button>

              <a
                ref={ctaPhoneRef}
                {...ctaPhoneMag}
                href="tel:+905358235885"
                className="magnetic-btn inline-flex items-center justify-center gap-2.5 px-5 py-3.5 sm:py-4 rounded-lg bg-[#09090B]/80 hover:bg-zinc-900 backdrop-blur-md text-white font-semibold text-sm sm:text-[15px] border border-[#D4AF7A]/40 hover:border-[#D4AF7A]/80 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#D4AF7A] shrink-0" />
                <span className="tabular-nums-editorial">0535 823 58 85</span>
              </a>
            </div>
          </div>

          {/* Right 5 Columns: Interactive 3D-Tilting Studio Visual Stage */}
          <div className="lg:col-span-5 animate-editorial-in">
            <div
              ref={stageRef}
              {...stageTiltHandlers}
              className="tilt-spotlight-card group relative rounded-2xl bg-[#09090B]/[0.84] backdrop-blur-2xl border border-[#C5A47E]/40 ring-1 ring-[#D4AF7A]/20 p-2.5 sm:p-3 shadow-[0_36px_90px_rgba(0,0,0,0.75)]"
            >
              {/* Live Cursor Champagne-Gold Specular Sheen */}
              <div aria-hidden="true" className="spotlight-glow-dark" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-[#FFF6E5]/75 to-transparent z-30"
              />

              {/* Studio Folded Cotton Towels Visual */}
              <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden bg-[#09090B]">
                <img
                  src="/images/textile-poster.jpg"
                  alt="Aslancan Tekstil Denizli %100 Pamuk Havlu ve Bornoz"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-[#09090B]/20" />

                {/* Floating 3D Sculpted Textile Emblem */}
                <div
                  className="hidden sm:block absolute top-3.5 right-3.5 z-20"
                  style={{ transform: 'translateZ(26px)' }}
                >
                  <CottonLoom3D className="w-12 h-12" />
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-200 z-20">
                  <span>{STAGE_LABEL[lang]}</span>
                  <span className="text-[#E5C99B] tabular-nums-editorial">08:30 – 18:00</span>
                </div>
              </div>

              {/* Ultra-Minimal 3-Metric Hairline Strip */}
              <div className="grid grid-cols-3 divide-x divide-white/10 pt-3.5 pb-1.5 px-1 text-center">
                {STAGE_STATS.map((item, idx) => (
                  <div key={idx} className="px-2">
                    <span className="block font-luxury tabular-nums-editorial text-lg sm:text-xl font-bold text-gold-metallic leading-tight">
                      {item.value[lang]}
                    </span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 mt-0.5">
                      {item.label[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimalist Supahero Vertical Scroll-Cue Hairline (Desktop) */}
      <div className="relative z-10 hidden lg:flex justify-center pb-4 -mt-2">
        <a
          href="#kurumsal"
          aria-label={SCROLL_CUE_LABEL[lang]}
          className="group inline-flex flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-zinc-400 hover:text-[#E5C99B] transition-colors"
        >
          <span>{SCROLL_CUE_LABEL[lang]}</span>
          <span className="relative w-[1px] h-7 bg-white/15 overflow-hidden">
            <span className="animate-scroll-cue absolute inset-x-0 top-0 h-3.5 bg-gradient-to-b from-transparent via-[#D4AF7A] to-[#FFF6E5]" />
          </span>
        </a>
      </div>

      {/* Bottom Brand Marquee Ribbon */}
      <div className="relative z-10 w-full bg-[#09090B]/[0.92] backdrop-blur-md border-t border-[#C5A47E]/30 py-3.5 overflow-hidden">
        <div className="flex items-center gap-10 animate-marquee-fast w-max px-4">
          {[...marqueeList, ...marqueeList].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-zinc-200 uppercase whitespace-nowrap">
                {item}
              </span>
              <span className="text-[#D4AF7A] text-xs">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
