import React, { useCallback, useState, useEffect } from 'react';
import { ArrowRight, X, ChevronLeft, ChevronRight, ZoomIn, Play } from 'lucide-react';
import { Language, LocalizedText } from '../data/productsData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useTiltSpotlight, useScrollScrub } from '../hooks/useKineticEffects';
import {
  QualityCrown3D,
  BathrobeSculpt3D,
  ShieldDrop3D,
  FreightCube3D,
} from './LuxuryIcons3D';

interface AboutWorkshopProps {
  lang: Language;
}

const KINETIC_BAND_TEXT: LocalizedText = {
  tr: 'DENİZLİ  ✦  HAVLU  ✦  BORNOZ  ✦  NEVRESİM  ✦  ALEZ  ✦  1. 2. 3. KALİTE  ✦  81 İL SEVKİYAT  ✦  ',
  en: 'DENIZLI  ✦  TOWELS  ✦  BATHROBES  ✦  BEDDING  ✦  PROTECTORS  ✦  1ST–3RD GRADE  ✦  81 PROVINCES  ✦  ',
  de: 'DENIZLI  ✦  HANDTÜCHER  ✦  BADEMÄNTEL  ✦  BETTWÄSCHE  ✦  SCHONER  ✦  1.–3. WAHL  ✦  VERSAND  ✦  ',
  bg: 'ДЕНИЗЛИ  ✦  КЪРПИ  ✦  ХАЛАТИ  ✦  СПАЛНО БЕЛЬО  ✦  ПРОТЕКТОРИ  ✦  1–3 КАЧЕСТВО  ✦  ДОСТАВКА  ✦  ',
};

const SECTION_EYEBROW: LocalizedText = {
  tr: 'ASLANCAN TEKSTİL • MERKEZEFENDİ / DENİZLİ',
  en: 'ASLANCAN TEXTILE • DENIZLI SUPPLY CENTER',
  de: 'ASLANCAN TEXTIL • ZENTRALLAGER DENIZLI',
  bg: 'АСЛАНДЖАН ТЕКСТИЛ • ЦЕНТРАЛЕН СКЛАД ДЕНИЗЛИ',
};

const SECTION_HEADING: LocalizedText = {
  tr: 'Her Bütçeye Uygun 1. 2. 3. Kalite Doğrudan Depo Tedariği',
  en: 'Direct Warehouse Supply Across 1st, 2nd & 3rd Quality Grades',
  de: 'Direktlieferung ab Lager in 1., 2. & 3. Qualitätsstufe',
  bg: 'Директна складова доставка в 1-во, 2-ро и 3-то качество',
};

const SECTION_LEAD: LocalizedText = {
  tr: 'Mağaza, otel, spor salonu, yurt ve toptancılara aracı komisyonu olmadan %100 Denizli pamuğu havlu, bornoz, nevresim ve alez.',
  en: '100% Denizli cotton towels, bathrobes, bedding, and protectors direct to stores, hotels, gyms, dorms, and wholesalers.',
  de: '100 % Denizli-Baumwolle für Geschäfte, Hotels, Fitnessstudios, Wohnheime und Großhändler ohne Zwischenhändler.',
  bg: '100% памук от Денизли за магазини, хотели, фитнеси, общежития и търговци без посредници.',
};

const LIST_CTA: LocalizedText = {
  tr: 'Güncel Depo Fiyat Listesi İste',
  en: 'Request Current Price List',
  de: 'Aktuelle Preisliste anfordern',
  bg: 'Поискайте ценова листа',
};

interface PillarMediaItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
}

interface InteractivePillarItem {
  num: string;
  variant: 'dark' | 'light';
  icon: React.ComponentType<{ className?: string }>;
  title: LocalizedText;
  desc: LocalizedText;
  spec: LocalizedText;
  media?: PillarMediaItem[];
}

const SHOWCASE_CARDS: InteractivePillarItem[] = [
  {
    num: '01',
    variant: 'dark',
    icon: QualityCrown3D,
    title: {
      tr: '1. Kalite — Vitrin & Otel Serisi',
      en: '1st Quality — Retail & Hotel Class',
      de: '1. Qualität — Fachhandel & Hotel',
      bg: '1-во качество — Магазин и Хотел',
    },
    desc: {
      tr: 'Sıfır hata, tam gramaj, 20/2 ring iplik ve çift dikişli lüks Denizli dokuması.',
      en: 'Flawless full-GSM 20/2 ring cotton with double-stitched durability for stores and hotels.',
      de: 'Fehlerfreie volle Grammatur mit 20/2 Ringzwirn und Doppelnaht für Fachhandel und Hotels.',
      bg: 'Безупречен пълен грамаж, ринг прежда 20/2 и двоен шев за магазини и хотели.',
    },
    spec: {
      tr: '20/2 Ring • Tam Gramaj',
      en: '20/2 Ring • Full GSM',
      de: '20/2 Ring • Volle GSM',
      bg: '20/2 Ринг • Пълен GSM',
    },
    media: [
      {
        type: 'video',
        src: '/videos/birinci-kalite-depo.mp4',
        poster: '/images/birinci-kalite-video-poster.jpg',
        alt: '1. Kalite Denizli merkez depo stok videosu',
      },
      {
        type: 'image',
        src: '/images/birinci-kalite-1.jpg',
        alt: '1. Kalite pamuk havlu renk skalası',
      },
      {
        type: 'image',
        src: '/images/birinci-kalite-2.jpg',
        alt: '1. Kalite el yüz ve banyo havlu serisi',
      },
      {
        type: 'image',
        src: '/images/birinci-kalite-3.jpg',
        alt: '1. Kalite 7-8 yaş çocuk bornozu balyaları',
      },
      {
        type: 'image',
        src: '/images/birinci-kalite-4.jpg',
        alt: '1. Kalite şeffaf paketli pastel havlu balyaları',
      },
      {
        type: 'image',
        src: '/images/birinci-kalite-5.jpg',
        alt: '1. Kalite renkli paketli havlu balyaları',
      },
      {
        type: 'image',
        src: '/images/birinci-kalite-6.jpg',
        alt: '1. Kalite Denizli depo balya stok duvarı',
      },
      {
        type: 'image',
        src: '/images/birinci-kalite-7.jpg',
        alt: '1. Kalite bordürlü renkli havlu stokları',
      },
      {
        type: 'image',
        src: '/images/birinci-kalite-8.jpg',
        alt: '1. Kalite depo içi havlu ve pike serileri',
      },
    ],
  },
  {
    num: '02',
    variant: 'light',
    icon: BathrobeSculpt3D,
    title: {
      tr: '2. Kalite — Ekonomik Toptan Seri',
      en: '2nd Quality — High-Margin Wholesale',
      de: '2. Qualität — Preiswerte Großhandelsserie',
      bg: '2-ро качество — Икономична серия',
    },
    desc: {
      tr: 'Milimetrik ton farkıyla ayrılan, 1. kaliteyle aynı yumuşaklıkta yüksek kâr marjlı grup.',
      en: 'Separated by tiny shade variances — identical cotton softness at highly competitive margins.',
      de: 'Minimale Nuancenabweichung — identische Baumwollweichheit bei starker Handelsspanne.',
      bg: 'Минимална разлика в нюанса — същата памучна мекота на изключително изгодна цена.',
    },
    spec: {
      tr: 'Yüksek Kâr Marjı • Bukle',
      en: 'High Margin • Cotton Terry',
      de: 'Hohe Marge • Frottee',
      bg: 'Висок марж • Хавлия',
    },
  },
  {
    num: '03',
    variant: 'light',
    icon: ShieldDrop3D,
    title: {
      tr: '3. Kalite Kiloluk Havlu',
      en: '3rd Quality Per-Kg Towels',
      de: '3. Qualität Kiloware-Handtücher',
      bg: '3-то качество кърпи на кг',
    },
    desc: {
      tr: 'Kampanya reyonları, pazarlar ve toplu alımlar için tartı bazlı şeffaf paketli 3. kalite kiloluk havlu balyaları.',
      en: 'Weight-priced transparent-packed 3rd quality cotton towel bales built for high-turnover promotions and wholesale.',
      de: 'Nach Gewicht kalkulierte, transparent verpackte 3.-Wahl-Handtuchballen für Aktionsflächen und Großabnehmer.',
      bg: 'Прозрачно пакетирани бали хавлиени кърпи 3-то качество на килограм за промо щандове и обемни поръчки.',
    },
    spec: {
      tr: 'KG Bazlı • Tasnifli Paket',
      en: 'Per-Kg • Sorted Packs',
      de: 'Pro Kg • Sortierte Pakete',
      bg: 'На кг • Сортирани пакети',
    },
    media: [
      {
        type: 'image',
        src: '/images/kiloluk-3-kalite-1.jpg',
        alt: '3. Kalite kiloluk havlu depo paketi 1',
      },
      {
        type: 'image',
        src: '/images/kiloluk-3-kalite-2.jpg',
        alt: '3. Kalite kiloluk havlu depo paketi 2',
      },
      {
        type: 'image',
        src: '/images/kiloluk-3-kalite-3.jpg',
        alt: '3. Kalite kiloluk havlu depo paketi 3',
      },
      {
        type: 'image',
        src: '/images/kiloluk-3-kalite-4.jpg',
        alt: '3. Kalite kiloluk havlu depo paketi 4',
      },
      {
        type: 'image',
        src: '/images/kiloluk-3-kalite-5.jpg',
        alt: '3. Kalite kiloluk havlu depo paketi 5',
      },
    ],
  },
  {
    num: '04',
    variant: 'light',
    icon: FreightCube3D,
    title: {
      tr: '81 İle Aynı Gün Ambar & Kargo',
      en: 'Same-Day 81-Province Freight & Cargo',
      de: 'Täglicher Versand in alle 81 Provinzen',
      bg: 'Ежедневна спедиция в 81 области',
    },
    desc: {
      tr: 'Akçeşme merkez depodan çuval ve kolilerle tüm Türkiye’ye hızlı anlaşmalı sevkiyat.',
      en: 'Count-checked bales and cartons dispatched daily via partnered Denizli freight lines.',
      de: 'Geprüfte Ballen und Kartons täglich per Partner-Spedition direkt ab Lager Akcesme.',
      bg: 'Проверени чували и кашони, изпращани ежедневно чрез партньорски спедиции от Денизли.',
    },
    spec: {
      tr: 'Çuval & Koli • Aynı Gün',
      en: 'Bale & Box • Same Day',
      de: 'Ballen & Karton • Täglich',
      bg: 'Чувал и кашон • Днес',
    },
  },
];

const TiltPillarCard: React.FC<{
  item: InteractivePillarItem;
  lang: Language;
  delay: number;
  onOpenMedia?: (media: PillarMediaItem[], index: number, title: string, num: string) => void;
}> = ({ item, lang, delay, onOpenMedia }) => {
  const { ref, tiltHandlers } = useTiltSpotlight<HTMLDivElement>(4.5);
  const Icon3D = item.icon;
  const isDark = item.variant === 'dark';

  return (
    <div
      ref={ref}
      {...tiltHandlers}
      data-reveal=""
      data-delay={String(delay)}
      className={`tilt-spotlight-card group rounded-2xl p-6 sm:p-7 overflow-hidden border transition-colors ${
        isDark
          ? 'bg-[#09090B] text-white border-[#C5A47E]/50 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.36)]'
          : 'bg-[#FAF8F5] text-zinc-900 border-zinc-200/90 hover:border-[#C5A47E] hover:bg-white hover:shadow-[0_22px_50px_-18px_rgba(154,116,62,0.22)]'
      }`}
    >
      <div aria-hidden="true" className={isDark ? 'spotlight-glow-dark' : 'spotlight-glow'} />
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-[#F3E3C3]/75 to-transparent"
        />
      )}

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3 mb-3">
            <span
              className={`font-luxury tabular-nums-editorial text-xl font-bold leading-none ${
                isDark ? 'text-gold-metallic' : 'text-[#9A743E]'
              }`}
            >
              {item.num}
            </span>
            <span
              className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                isDark ? 'text-[#E5C99B]' : 'text-zinc-500'
              }`}
            >
              {item.spec[lang]}
            </span>
          </div>

          <h3
            className={`font-luxury text-xl sm:text-2xl font-bold leading-snug mb-2 ${
              isDark ? 'text-white' : 'text-zinc-900'
            }`}
          >
            {item.title[lang]}
          </h3>
          <p
            className={`text-sm leading-relaxed max-w-lg ${
              isDark ? 'text-zinc-300' : 'text-zinc-600'
            }`}
          >
            {item.desc[lang]}
          </p>
        </div>

        {/* 56px Glossy Sculpted 3D Icon (direct, zero wrapper box) */}
        <div className="shrink-0 pt-0.5">
          <Icon3D className="w-14 h-14" />
        </div>
      </div>

      {/* Real Warehouse Media Strip (Photos & Depot Video) */}
      {item.media && item.media.length > 0 && (
        <div
          className={`relative z-10 mt-5 pt-4 border-t ${
            isDark ? 'border-white/10' : 'border-zinc-200/80'
          }`}
        >
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {item.media.map((m, mediaIdx) => (
              <button
                key={m.src}
                type="button"
                onClick={() => onOpenMedia?.(item.media!, mediaIdx, item.title[lang], item.num)}
                aria-label={`${item.title[lang]} — ${mediaIdx + 1}/${item.media!.length}`}
                className={`group/thumb relative aspect-[4/3] rounded-lg overflow-hidden border bg-zinc-900 focus:outline-none transition-all ${
                  isDark
                    ? 'border-white/15 hover:border-[#D4AF7A]'
                    : 'border-zinc-200 hover:border-[#C5A47E]'
                }`}
              >
                <img
                  src={m.type === 'video' ? m.poster || '/images/birinci-kalite-video-poster.jpg' : m.src}
                  alt={m.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover/thumb:scale-110 transition-transform duration-500"
                />
                {m.type === 'video' ? (
                  <span className="pointer-events-none absolute inset-0 bg-zinc-950/35 group-hover/thumb:bg-zinc-950/20 transition-colors flex flex-col items-center justify-center gap-0.5">
                    <span className="w-7 h-7 rounded-full bg-gold-metallic text-zinc-950 flex items-center justify-center shadow-md">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white drop-shadow">
                      Video
                    </span>
                  </span>
                ) : (
                  <span className="pointer-events-none absolute inset-0 bg-zinc-950/0 group-hover/thumb:bg-zinc-950/30 transition-colors flex items-center justify-center">
                    <ZoomIn className="w-3.5 h-3.5 text-white opacity-0 group-hover/thumb:opacity-100 transition-opacity" />
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const AboutWorkshop: React.FC<AboutWorkshopProps> = ({ lang }) => {
  const sectionRef = useScrollReveal<HTMLElement>();
  const { ref: photoTiltRef, tiltHandlers: photoTiltHandlers } = useTiltSpotlight<HTMLDivElement>(4);
  const [lightboxState, setLightboxState] = useState<{
    media: PillarMediaItem[];
    index: number;
    title: string;
    num: string;
  } | null>(null);

  useEffect(() => {
    if (!lightboxState) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.media.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.media.length) % prev.media.length }
            : null
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxState]);

  // Scroll-scrubbed horizontal kinetic band tied directly to vertical scroll
  const handleMarqueeScrub = useCallback((el: HTMLDivElement, progress: number) => {
    const track = el.firstElementChild as HTMLElement | null;
    if (!track) return;
    const shiftX = (progress - 0.5) * -320;
    track.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
  }, []);

  const kineticBandRef = useScrollScrub<HTMLDivElement>(handleMarqueeScrub);
  const bandChunk = KINETIC_BAND_TEXT[lang];

  return (
    <section ref={sectionRef} id="kurumsal" className="bg-white">
      {/* Scrolltide Scroll-Scrubbed Horizontal Kinetic Marquee Band */}
      <div
        ref={kineticBandRef}
        aria-hidden="true"
        className="w-full bg-[#09090B] border-y border-[#C5A47E]/30 py-4 sm:py-5 overflow-hidden select-none"
      >
        <div className="flex whitespace-nowrap w-max will-change-transform">
          <span className="font-brand text-lg sm:text-2xl lg:text-3xl font-bold tracking-[0.22em] text-gold-metallic opacity-90 uppercase">
            {bandChunk}
            {bandChunk}
            {bandChunk}
          </span>
        </div>
      </div>

      {/* Scrolltide Sticky Split Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Column (lg:sticky lg:top-28) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start" data-reveal="">
            <div className="flex items-center gap-3 mb-3">
              <span className="gold-rule-draw w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A743E]">
                {SECTION_EYEBROW[lang]}
              </p>
            </div>

            <h2
              data-reveal="clip"
              className="font-luxury text-2xl sm:text-4xl font-bold text-zinc-900 tracking-tight leading-[1.15] mb-4"
            >
              {SECTION_HEADING[lang]}
            </h2>

            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-7">
              {SECTION_LEAD[lang]}
            </p>

            {/* Tactile 3D-Tilt Framed Studio Towel Visual */}
            <div
              ref={photoTiltRef}
              {...photoTiltHandlers}
              className="tilt-spotlight-card p-2 rounded-2xl bg-[#FAF8F5] border border-zinc-200/90 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.16)] mb-6 overflow-hidden"
            >
              <div aria-hidden="true" className="spotlight-glow" />
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#09090B]">
                <img
                  src="/images/otel-havlu.jpg"
                  alt="Aslancan Tekstil Denizli %100 Pamuk Havlu Koleksiyonu"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/65 via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-200">
                  <span>50x90 • 70x140 • 90x150</span>
                  <span className="text-[#E5C99B]">%100 PAMUK</span>
                </div>
              </div>
            </div>

            <a
              href="#iletisim"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#9A743E] hover:text-zinc-950 transition-colors underline underline-offset-4"
            >
              <span>{LIST_CTA[lang]}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
            </a>
          </div>

          {/* Flowing Right Column: 4 Interactive 3D-Tilt + Cursor-Spotlight Cards with 56px Glossy 3D Icons */}
          <div className="lg:col-span-7 space-y-5">
            {SHOWCASE_CARDS.map((item, idx) => (
              <TiltPillarCard
                key={item.num}
                item={item}
                lang={lang}
                delay={idx + 1}
                onOpenMedia={(media, index, title, num) =>
                  setLightboxState({ media, index, title, num })
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Pillar Real Warehouse Photos & Video */}
      {lightboxState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxState.title}
          onClick={() => setLightboxState(null)}
          className="fixed inset-0 z-50 bg-[#09090B]/[0.9] backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in bg-[#09090B] border border-[#C5A47E]/45 rounded-xl max-w-3xl w-full max-h-[92vh] overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="relative bg-zinc-950 flex items-center justify-center h-[58vh] min-h-[280px]">
              {lightboxState.media[lightboxState.index].type === 'video' ? (
                <video
                  key={lightboxState.media[lightboxState.index].src}
                  src={lightboxState.media[lightboxState.index].src}
                  poster={lightboxState.media[lightboxState.index].poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <img
                  src={lightboxState.media[lightboxState.index].src}
                  alt={lightboxState.media[lightboxState.index].alt}
                  className="max-h-full max-w-full object-contain"
                />
              )}
              <button
                type="button"
                onClick={() =>
                  setLightboxState((prev) =>
                    prev
                      ? {
                          ...prev,
                          index: (prev.index - 1 + prev.media.length) % prev.media.length,
                        }
                      : null
                  )
                }
                aria-label="Previous"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-zinc-950/80 text-white hover:text-[#D4AF7A] border border-white/20"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxState((prev) =>
                    prev ? { ...prev, index: (prev.index + 1) % prev.media.length } : null
                  )
                }
                aria-label="Next"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-zinc-950/80 text-white hover:text-[#D4AF7A] border border-white/20"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                aria-label="Close"
                className="absolute top-3 right-3 p-2 rounded-full bg-zinc-950/80 text-white hover:text-[#D4AF7A] border border-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-zinc-900 px-5 py-3 flex items-center justify-center gap-2 flex-wrap border-t border-white/10">
              {lightboxState.media.map((m, mIdx) => (
                <button
                  key={m.src}
                  type="button"
                  onClick={() =>
                    setLightboxState((prev) => (prev ? { ...prev, index: mIdx } : null))
                  }
                  className={`relative w-14 h-10 rounded-lg overflow-hidden border-2 transition-all ${
                    lightboxState.index === mIdx
                      ? 'border-[#D4AF7A] scale-105'
                      : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={m.type === 'video' ? m.poster || '/images/birinci-kalite-video-poster.jpg' : m.src}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  {m.type === 'video' && (
                    <span className="absolute inset-0 bg-zinc-950/40 flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 text-[#E5C99B] fill-current" />
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="px-5 py-4 text-white flex items-center justify-between gap-4 border-t border-white/10">
              <div>
                <span className="text-[11px] font-bold text-[#D4AF7A] uppercase tracking-wider tabular-nums-editorial">
                  {lightboxState.num} • {lightboxState.index + 1} / {lightboxState.media.length}
                </span>
                <h4 className="font-luxury text-lg sm:text-xl font-bold">{lightboxState.title}</h4>
              </div>
              <a
                href="#iletisim"
                onClick={() => setLightboxState(null)}
                className="px-4 py-2.5 rounded-lg bg-gold-metallic text-zinc-950 font-bold text-xs whitespace-nowrap shrink-0"
              >
                {LIST_CTA[lang]}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutWorkshop;
