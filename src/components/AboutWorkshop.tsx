import React, { useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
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

interface InteractivePillarItem {
  num: string;
  variant: 'dark' | 'light';
  icon: React.ComponentType<{ className?: string }>;
  title: LocalizedText;
  desc: LocalizedText;
  spec: LocalizedText;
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
      tr: '3. Kalite & İhracat Fazlası Kiloluk',
      en: '3rd Quality & Per-Kg Export Surplus',
      de: '3. Qualität & Export-Kiloware',
      bg: '3-то качество и стока на кг',
    },
    desc: {
      tr: 'Kampanya reyonları, pazarlar ve toplu alımlar için tartı bazlı paketli stok havlular.',
      en: 'Weight-priced sorted export-surplus cotton packs built for high-turnover promotions.',
      de: 'Nach Gewicht kalkulierte Exportposten für Aktionsflächen und kostensensible Großabnehmer.',
      bg: 'Сортирани износни партиди на килограм за промо щандове и обемни поръчки.',
    },
    spec: {
      tr: 'KG Bazlı • Tasnifli Paket',
      en: 'Per-Kg • Sorted Packs',
      de: 'Pro Kg • Sortierte Pakete',
      bg: 'На кг • Сортирани пакети',
    },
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

const TiltPillarCard: React.FC<{ item: InteractivePillarItem; lang: Language; delay: number }> = ({
  item,
  lang,
  delay,
}) => {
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
    </div>
  );
};

const AboutWorkshop: React.FC<AboutWorkshopProps> = ({ lang }) => {
  const sectionRef = useScrollReveal<HTMLElement>();
  const { ref: photoTiltRef, tiltHandlers: photoTiltHandlers } = useTiltSpotlight<HTMLDivElement>(4);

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
              <TiltPillarCard key={item.num} item={item} lang={lang} delay={idx + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutWorkshop;
