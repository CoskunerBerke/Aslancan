import React, { useState, useEffect } from 'react';
import { ZoomIn, ZoomOut, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Language, LocalizedText } from '../data/productsData';

interface WorkshopGalleryProps {
  lang: Language;
}

const GALLERY_BADGE: LocalizedText = {
  tr: 'ÜRÜN & DOKUMA GALERİSİ • 1. 2. 3. KALİTE SEÇENEKLERİ',
  en: 'PRODUCT & WEAVING GALLERY • 1ST, 2ND, 3RD QUALITY OPTIONS',
  de: 'PRODUKT- & WEBEREI-GALERIE • 1., 2. & 3. QUALITÄT',
  bg: 'ГАЛЕРИЯ ПРОДУКТИ И ТЪКАНИ • 1-ВО, 2-РО И 3-ТО КАЧЕСТВО',
};

const GALLERY_TITLE: LocalizedText = {
  tr: 'Havlu, Bornoz, Nevresim Takımı, Banyo Paspası ve Sıvı Geçirmez Alez Koleksiyonumuz',
  en: 'Our Towel, Bathrobe, Duvet Cover Set, Bath Mat & Waterproof Protector Collection',
  de: 'Unsere Kollektion: Handtücher, Bademäntel, Bettwäsche, Badematten & Matratzenschoner',
  bg: 'Нашата колекция: Кърпи, халати, спални комплекти, постелки за баня и непромокаеми протектори',
};

const GALLERY_HINT: LocalizedText = {
  tr: 'Kumaş dokusunu, bukle yoğunluğunu ve dikiş detaylarını yakından incelemek için görsellere tıklayın.',
  en: 'Click any studio photo to zoom in and inspect cotton weave density, terry thickness, and stitching up close.',
  de: 'Klicken Sie auf ein Foto, um Webstruktur, Frottee-Dichte und Nähte in der Großansicht zu prüfen.',
  bg: 'Кликнете върху снимка, за да увеличите и разгледате плътността на тъканта и шевовете отблизо.',
};

const INSPECT_LABEL: LocalizedText = {
  tr: 'Dokuyu Yakından İncele',
  en: 'Inspect Fabric Weave',
  de: 'Gewebe prüfen',
  bg: 'Разгледай тъканта',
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
  en: 'Request Quote for This Group',
  de: 'Preis für diese Gruppe anfragen',
  bg: 'Поискайте оферта за тази група',
};

const ESC_HINT: LocalizedText = {
  tr: 'ESC ile kapat • ← → ile geçiş yap',
  en: 'ESC to close • ← → to browse',
  de: 'ESC zum Schließen • ← → blättern',
  bg: 'ESC за затваряне • ← → навигация',
};

const GALLERY_PHOTOS: {
  num: string;
  src: string;
  spec: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
}[] = [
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
      tr: 'Havlu & Otel Havlusu Grubu (50x90 • 70x140 • 90x150 — 1. 2. 3. Kalite)',
      en: 'Towel Collection (50x90 • 70x140 • 90x150 — 1st, 2nd, 3rd Quality)',
      de: 'Handtuch-Kollektion (50x90 • 70x140 • 90x150 — 1., 2. & 3. Qualität)',
      bg: 'Колекция хавлиени кърпи (50x90 • 70x140 • 90x150 — 1, 2, 3 качество)',
    },
    subtitle: {
      tr: 'Havlu satan mağazalar, işletmeler ve toptancılar için %100 Denizli pamuğu 1. 2. 3. kalite çift dikişli el, yüz, banyo ve otel havluları',
      en: '100% Denizli cotton double-stitched 1st, 2nd, and 3rd quality hand, face, bath, and commercial towels for stores and businesses',
      de: 'Doppelt genähte Hand-, Gesichts- und Duschtücher aus 100 % Denizli-Baumwolle in 1., 2. und 3. Qualität für Händler und Betriebe',
      bg: 'Двойно подшити кърпи за ръце, лице и баня от 100% памук Денизли в 1-во, 2-ро и 3-то качество за магазини и фирми',
    },
  },
  {
    num: '02',
    src: '/images/bornoz-grubu.jpg',
    spec: {
      tr: 'ŞAL YAKA & KİMONO • S–XXL / 2–14 YAŞ',
      en: 'SHAWL & KIMONO • S–XXL / AGES 2–14',
      de: 'SCHALKRAGEN & KIMONO • S–XXL / 2–14 J.',
      bg: 'ШАЛ ЯКА И КИМОНО • S–XXL / 2–14 Г.',
    },
    title: {
      tr: 'Bornoz Grubu (Yetişkin S-XXL & Çocuk Bornozu — 1. 2. 3. Kalite)',
      en: 'Bathrobe Collection (Adult S-XXL & Kids Bathrobes — 1st, 2nd, 3rd Quality)',
      de: 'Bademantel-Kollektion (Erwachsene S-XXL & Kinder — 1., 2. & 3. Qualität)',
      bg: 'Колекция халати за баня (Възрастни S-XXL и детски — 1, 2, 3 качество)',
    },
    subtitle: {
      tr: 'Bornoz satan mağazalar, toptancılar ve işletmeler için şal yaka, kimono ve kapüşonlu %100 pamuk 1. 2. 3. kalite bornoz çeşitleri',
      en: 'Shawl-collar, kimono, and hooded 100% cotton bathrobes in 1st, 2nd, and 3rd quality grades for bathrobe retailers and wholesalers',
      de: 'Schalkragen-, Kimono- und Kapuzenbademäntel aus 100 % Baumwolle in 1., 2. und 3. Qualität für Fachhandel und Großhandel',
      bg: 'Халати с шал яка, кимоно и качулка от 100% памук в 1-во, 2-ро и 3-то качество за магазини и търговци на едро',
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
      tr: 'Nevresim Takımları, Çarşaf & Sıvı Geçirmez Yatak Koruyucu Alez',
      en: 'Duvet Cover Sets, Bed Sheets & Waterproof Mattress Protectors',
      de: 'Bettwäsche-Sets, Spannbettlaken & Wasserdichte Matratzenschoner',
      bg: 'Спални комплекти, чаршафи и непромокаеми протектори за матраци',
    },
    subtitle: {
      tr: 'Çizgili saten ve pamuk ranforce nevresim takımları, lastikli/düz çarşaflar ve kapitoneli/membranlı sıvı geçirmez yatak alezleri',
      en: 'Striped sateen and cotton ranforce duvet cover sets, fitted/flat sheets, and quilted membrane waterproof mattress protectors',
      de: 'Streifensatin- und Baumwoll-Ranforce-Bettwäsche, Spannbettlaken und gesteppte wasserdichte Membran-Matratzenschoner',
      bg: 'Раирани сатенени и памучни ранфорс спални комплекти, чаршафи с ластик и капитонирани непромокаеми протектори',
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
      tr: 'Ayak İzli Banyo Paspası & 1. 2. 3. Kalite Kiloluk Stok Havlular',
      en: 'Footprint Bath Mats & 1st, 2nd, 3rd Quality Per-Kg Stock Towels',
      de: 'Fußmotiv-Badematten & 1., 2., 3. Qualität Lagerhandtücher pro Kg',
      bg: 'Постелки за баня и стокови кърпи на килограм (1, 2, 3 качество)',
    },
    subtitle: {
      tr: 'Ağır gramajlı Yunan bordürlü ayak izli banyo paspasları ve tartı bazlı ihracat fazlası kiloluk paketli stok havlular',
      en: 'Heavyweight Greek-border footprint bath mats and packaged export-surplus per-kilo stock towels shipped across 81 provinces',
      de: 'Schwere Badematten mit Mäander-Bordüre und verpackte Exportüberschuss-Handtücher nach Gewicht (pro Kg)',
      bg: 'Плътни постелки за баня с гръцки бордюр и пакетирани стокови кърпи на килограм с доставка в 81 области',
    },
  },
];

const WorkshopGallery: React.FC<WorkshopGalleryProps> = ({ lang }) => {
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
    <section id="galeri" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 sm:mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#9A743E]">
                {GALLERY_BADGE[lang]}
              </p>
            </div>
            <h2 className="font-luxury text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight">
              {GALLERY_TITLE[lang]}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 max-w-sm leading-relaxed">
            {GALLERY_HINT[lang]}
          </p>
        </div>

        {/* Strict 2x2 Real Studio Photography Grid (aspect-[16/10]) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <article
              key={photo.src}
              className="group rounded-xl overflow-hidden border border-zinc-200 hover:border-[#C5A47E] bg-[#09090B] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_60px_-16px_rgba(154,116,62,0.24)] flex flex-col"
            >
              <button
                type="button"
                onClick={() => openPhoto(idx)}
                aria-label={`${INSPECT_LABEL[lang]}: ${photo.title[lang]}`}
                className="relative aspect-[16/10] w-full overflow-hidden text-left cursor-zoom-in block focus:outline-none"
              >
                <img
                  src={photo.src}
                  alt={photo.title[lang]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-white">
                  <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#E5C99B]">
                    {photo.num} • {photo.spec[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-[#09090B]/85 backdrop-blur-sm border border-[#C5A47E]/45 text-[11px] font-semibold text-white group-hover:border-[#D4AF7A] transition-colors shrink-0">
                    <ZoomIn className="w-3.5 h-3.5 text-[#D4AF7A] shrink-0" />
                    <span className="hidden sm:inline">{INSPECT_LABEL[lang]}</span>
                  </span>
                </div>
              </button>

              <div className="p-6 bg-white border-t border-zinc-200 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-luxury text-lg sm:text-xl font-bold text-zinc-900 leading-snug">
                    {photo.title[lang]}
                  </h3>
                  <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
                    {photo.subtitle[lang]}
                  </p>
                </div>
              </div>
            </article>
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
          className="fixed inset-0 z-50 bg-[#09090B]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in bg-[#09090B] border border-[#C5A47E]/45 rounded-xl max-w-5xl w-full max-h-[92vh] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.85)] flex flex-col"
          >
            {/* Top Toolbar */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 bg-zinc-950">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-luxury text-sm sm:text-base font-bold text-[#D4AF7A] shrink-0">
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
