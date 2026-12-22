import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ZoomIn, ZoomOut, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Language, LocalizedText } from '../data/productsData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useTiltSpotlight, useScrollScrub } from '../hooks/useKineticEffects';

interface WorkshopGalleryProps {
  lang: Language;
}

const GALLERY_BADGE: LocalizedText = {
  tr: 'STÜDYO DOKU GALERİSİ • 1. 2. 3. KALİTE',
  en: 'STUDIO WEAVE GALLERY • 1ST–3RD QUALITY',
  de: 'STUDIO-WEBEREI-GALERIE • 1.–3. QUALITÄT',
  bg: 'СТУДИЙНА ГАЛЕРИЯ ТЪКАНИ • 1–3 КАЧЕСТВО',
};

const GALLERY_TITLE: LocalizedText = {
  tr: 'Dokuyu Yakından İnceleyin',
  en: 'Inspect Our Textile Craft Up Close',
  de: 'Gewebe & Verarbeitung im Detail',
  bg: 'Разгледайте тъканите отблизо',
};

const GALLERY_HINT: LocalizedText = {
  tr: '1.75x yakınlaştırma ile kumaş dokusunu ve dikiş detaylarını görmek için görsele tıklayın.',
  en: 'Click any photo for a 1.75x lightbox zoom into weave and stitching.',
  de: 'Klicken Sie für 1,75x Zoom auf Webstruktur und Doppelnähte.',
  bg: 'Кликнете за 1.75x увеличение на тъканта и шевовете.',
};

const INSPECT_LABEL: LocalizedText = {
  tr: 'Yakından İncele',
  en: 'Inspect Weave',
  de: 'Zoom',
  bg: 'Увеличи',
};

const ZOOM_IN_LABEL: LocalizedText = {
  tr: '1.75x Yakınlaştır',
  en: '1.75x Zoom In',
  de: '1,75x Vergrößern',
  bg: '1.75x Увеличение',
};

const ZOOM_OUT_LABEL: LocalizedText = {
  tr: 'Normal Görünüm',
  en: 'Reset Zoom',
  de: 'Normalansicht',
  bg: 'Нормален изглед',
};

const LIGHTBOX_CTA: LocalizedText = {
  tr: 'Bu Grup İçin Fiyat Al',
  en: 'Request Quote',
  de: 'Preis anfragen',
  bg: 'Поискайте оферта',
};

const ESC_HINT: LocalizedText = {
  tr: 'ESC ile kapat • ← → ile geçiş yap',
  en: 'ESC to close • ← → to browse',
  de: 'ESC zum Schließen • ← → blättern',
  bg: 'ESC за затваряне • ← → навигация',
};

interface GalleryPhotoItem {
  num: string;
  src: string;
  spec: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
}

const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    num: '01',
    src: '/images/otel-havlu.jpg',
    spec: {
      tr: '%100 PAMUK • 20/2 & 16/1 RİNG',
      en: '100% COTTON • 20/2 & 16/1 RING',
      de: '100 % BAUMWOLLE • 20/2 & 16/1 RING',
      bg: '100% ПАМУК • 20/2 И 16/1 РИНГ',
    },
    title: {
      tr: 'Havlu & Otel Havlusu (50x90 • 70x140 • 90x150)',
      en: 'Towels & Hotel Towels (50x90 • 70x140 • 90x150)',
      de: 'Handtücher & Hotelhandtücher (50x90 • 70x140 • 90x150)',
      bg: 'Хавлиени и хотелски кърпи (50x90 • 70x140 • 90x150)',
    },
    subtitle: {
      tr: 'Çift dikişli, yüksek emici 1. 2. 3. kalite Denizli pamuğu.',
      en: 'Double-stitched, high-absorbency 1st–3rd quality Denizli cotton.',
      de: 'Doppelt vernähte, saugstarke Denizli-Baumwolle in 1.–3. Wahl.',
      bg: 'Двойно подшити високопопиващи кърпи от памук Денизли.',
    },
  },
  {
    num: '02',
    src: '/images/bornoz-vitrin.jpg',
    spec: {
      tr: 'KAPÜŞONLU & ŞAL YAKA • S–XXL / AİLE SETİ',
      en: 'HOODED & SHAWL COLLAR • S–XXL / FAMILY SETS',
      de: 'KAPUZE & SCHALKRAGEN • S–XXL / FAMILIEN-SETS',
      bg: 'КАЧУЛКА И ШАЛ ЯКА • S–XXL / СЕМЕЙНИ КОМПЛЕКТИ',
    },
    title: {
      tr: 'Kapüşonlu, Şal Yaka Bornozlar & Kutulu Aile Setleri',
      en: 'Hooded, Shawl-Collar Bathrobes & Boxed Family Sets',
      de: 'Bademäntel mit Kapuze, Schalkragen & Familien-Sets in Geschenkboxen',
      bg: 'Халати с качулка и шал яка и семейни комплекти в кутия',
    },
    subtitle: {
      tr: 'Yetişkin şal yaka, kimono ve kapüşonlu modeller ile Riamond Collection aile setleri.',
      en: 'Adult shawl-collar, kimono, and hooded styles with Riamond Collection family sets.',
      de: 'Modelle für Erwachsene mit Schalkragen, Kimono und Kapuze sowie Familien-Sets der Riamond Collection.',
      bg: 'Модели за възрастни с шал яка, кимоно и качулка, както и семейни комплекти Riamond Collection.',
    },
  },
  {
    num: '03',
    src: '/images/ev-tekstili.jpg',
    spec: {
      tr: '83 / 120 TEL SATEN • RANFORCE • PU MEMBRAN',
      en: '83 / 120 TC SATEEN • RANFORCE • PU MEMBRANE',
      de: '83 / 120 FADEN SATIN • RANFORCE • MEMBRAN',
      bg: '83 / 120 НИШКИ САТЕН • РАНФОРС • МЕМБРАНА',
    },
    title: {
      tr: 'Nevresim Takımı, Çarşaf & Sıvı Geçirmez Alez',
      en: 'Duvet Cover Sets, Sheets & Waterproof Protectors',
      de: 'Bettwäsche-Sets, Spannbettlaken & Matratzenschoner',
      bg: 'Спални комплекти, чаршафи и непромокаеми протектори',
    },
    subtitle: {
      tr: 'Çizgili saten, ranforce takımlar ve nefes alan membran alezler.',
      en: 'Striped sateen, ranforce sets, and breathable membrane protectors.',
      de: 'Streifensatin, Ranforce und atmungsaktive Membran-Matratzenschoner.',
      bg: 'Раиран сатен, ранфорс и дишащи непромокаеми протектори.',
    },
  },
  {
    num: '04',
    src: '/images/otel-paspas.jpg',
    spec: {
      tr: '50x70 AĞIR GRAMAJ • KİLOLUK STOK',
      en: '50x70 HEAVYWEIGHT • PER-KG STOCK',
      de: '50x70 SCHWERE QUALITÄT • KILOWARE',
      bg: '50x70 ВИСОК ГРАМАЖ • СТОКА НА КГ',
    },
    title: {
      tr: 'Ayak İzli Banyo Paspası & Kiloluk Stok Havlu',
      en: 'Footprint Bath Mats & Per-Kg Stock Towels',
      de: 'Fußmotiv-Badematten & Lagerhandtücher pro Kg',
      bg: 'Постелки за баня и стокови кърпи на кг',
    },
    subtitle: {
      tr: 'Ayak izli otel tipi paspaslar ve ihracat fazlası paketler.',
      en: 'Footprint hotel-style bath mats and export-surplus cotton packs.',
      de: 'Badematten mit Fußmotiv in Hotelqualität und Exportüberschuss-Pakete pro Kg.',
      bg: 'Хотелски постелки със стъпки и износни пакети на килограм.',
    },
  },
];

const GalleryTiltCard: React.FC<{
  photo: GalleryPhotoItem;
  idx: number;
  lang: Language;
  onOpen: () => void;
}> = ({ photo, idx, lang, onOpen }) => {
  const { ref: tiltRef, tiltHandlers } = useTiltSpotlight<HTMLElement>(4.5);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleParallax = useCallback((_el: HTMLDivElement, progress: number) => {
    if (!imgRef.current) return;
    const shiftY = (progress - 0.5) * -22;
    imgRef.current.style.transform = `scale(1.08) translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
  }, []);

  const parallaxWrapRef = useScrollScrub<HTMLDivElement>(handleParallax);

  return (
    <article
      ref={tiltRef}
      {...tiltHandlers}
      data-reveal=""
      data-delay={String((idx % 2) + 1)}
      className="tilt-spotlight-card group rounded-xl overflow-hidden border border-zinc-200/90 hover:border-[#C5A47E] bg-white hover:shadow-[0_24px_55px_-16px_rgba(154,116,62,0.24)] flex flex-col"
    >
      <div aria-hidden="true" className="spotlight-glow" />

      <div className="relative z-10 p-2 sm:p-2.5 bg-[#FAF8F5] border-b border-zinc-200/90">
        <div ref={parallaxWrapRef} className="overflow-hidden rounded-lg">
          <button
            type="button"
            onClick={onOpen}
            aria-label={`${INSPECT_LABEL[lang]}: ${photo.title[lang]}`}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#09090B] text-left cursor-zoom-in block focus:outline-none"
          >
            <img
              ref={imgRef}
              src={photo.src}
              alt={photo.title[lang]}
              loading="lazy"
              decoding="async"
              className={`w-full h-full object-cover ${
                photo.src.includes('bornoz-vitrin') ? 'object-top' : 'object-center'
              } will-change-transform`}
              style={{ transform: 'scale(1.08)' }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-white">
              <span className="tabular-nums-editorial text-[11px] font-bold tracking-[0.18em] uppercase text-[#E5C99B]">
                {photo.num} • {photo.spec[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-[#09090B]/85 backdrop-blur-sm border border-[#C5A47E]/45 text-[11px] font-semibold text-white group-hover:border-[#D4AF7A] transition-colors shrink-0">
                <ZoomIn className="w-3.5 h-3.5 text-[#D4AF7A] shrink-0" />
                <span className="hidden sm:inline">{INSPECT_LABEL[lang]}</span>
              </span>
            </div>
          </button>
        </div>
      </div>

      <div className="relative z-10 p-5 sm:p-6 bg-white flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-luxury text-lg sm:text-xl font-bold text-zinc-900 leading-snug">
            {photo.title[lang]}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 mt-1 leading-relaxed">
            {photo.subtitle[lang]}
          </p>
        </div>
      </div>
    </article>
  );
};

const WorkshopGallery: React.FC<WorkshopGalleryProps> = ({ lang }) => {
  const sectionRef = useScrollReveal<HTMLElement>();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  const openPhoto = (idx: number) => {
    setActiveIndex(idx);
    setIsZoomed(false);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    setIsZoomed(false);
  };

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
    setIsZoomed(false);
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length));
    setIsZoomed(false);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        showNext();
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  return (
    <section ref={sectionRef} id="galeri" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-12"
          data-reveal=""
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="gold-rule-draw w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#9A743E]">
                {GALLERY_BADGE[lang]}
              </p>
            </div>
            <h2
              data-reveal="clip"
              className="font-luxury text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight"
            >
              {GALLERY_TITLE[lang]}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 max-w-sm leading-relaxed">
            {GALLERY_HINT[lang]}
          </p>
        </div>

        {/* Strict 2x2 Real Studio Photography Grid with 3D Tilt, Cursor Spotlight & Parallax */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <GalleryTiltCard
              key={photo.src}
              photo={photo}
              idx={idx}
              lang={lang}
              onOpen={() => openPhoto(idx)}
            />
          ))}
        </div>
      </div>

      {/* Interactive Fabric & Weave Inspection Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[lang]}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#09090B]/[0.92] backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in bg-[#09090B] border border-[#C5A47E]/45 rounded-xl max-w-5xl w-full max-h-[92vh] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.85)] flex flex-col"
          >
            {/* Top Toolbar */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 bg-zinc-950">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-luxury tabular-nums-editorial text-sm sm:text-base font-bold text-[#D4AF7A] shrink-0">
                  {activePhoto.num} / 0{GALLERY_PHOTOS.length}
                </span>
                <span className="hidden sm:inline text-white/20">|</span>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-300 truncate">
                  {activePhoto.spec[lang]}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-[#C5A47E]/40 text-xs font-semibold text-[#E5C99B] transition-colors whitespace-nowrap"
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5 shrink-0" />
                      <span>{ZOOM_OUT_LABEL[lang]}</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5 shrink-0" />
                      <span>{ZOOM_IN_LABEL[lang]}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close"
                  className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-zinc-200 hover:text-[#D4AF7A] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Image Stage with Interactive Weave Zoom */}
            <div className="relative flex-1 min-h-[260px] sm:min-h-[420px] max-h-[60vh] bg-black overflow-auto flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.title[lang]}
                onClick={() => setIsZoomed((z) => !z)}
                className={`transition-transform duration-500 select-none ${
                  isZoomed
                    ? 'scale-[1.75] cursor-zoom-out object-contain max-h-[58vh]'
                    : 'scale-100 cursor-zoom-in max-h-[58vh] w-auto object-contain'
                }`}
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-[#09090B]/85 hover:bg-zinc-900 text-white hover:text-[#D4AF7A] border border-[#C5A47E]/35 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-[#09090B]/85 hover:bg-zinc-900 text-white hover:text-[#D4AF7A] border border-[#C5A47E]/35 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Caption, Thumbnails & Quote CTA */}
            <div className="px-4 sm:px-6 py-4 bg-zinc-950 border-t border-white/10 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <h4 className="font-luxury text-lg sm:text-xl font-bold text-white leading-snug">
                    {activePhoto.title[lang]}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-relaxed">
                    {activePhoto.subtitle[lang]}
                  </p>
                </div>

                <a
                  href="#iletisim"
                  onClick={closeLightbox}
                  className="luxury-shimmer inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gold-metallic text-zinc-950 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0"
                >
                  <span>{LIGHTBOX_CTA[lang]}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/10">
                <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                  {GALLERY_PHOTOS.map((thumb, tIdx) => (
                    <button
                      key={thumb.src}
                      type="button"
                      onClick={() => openPhoto(tIdx)}
                      aria-label={thumb.title[lang]}
                      className={`relative w-16 h-11 rounded overflow-hidden border-2 transition-all shrink-0 ${
                        activeIndex === tIdx
                          ? 'border-[#D4AF7A] opacity-100'
                          : 'border-white/15 opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img src={thumb.src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <span className="text-[11px] text-zinc-400 tracking-wide whitespace-nowrap">
                  {ESC_HINT[lang]}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default WorkshopGallery;
