import React, { useEffect, useRef } from 'react';
import { Phone, MessageSquare, Truck, ArrowRight } from 'lucide-react';
import { Language, LocalizedText } from '../data/productsData';

interface HeroProps {
  lang: Language;
  onGoToContact: () => void;
}

const MARQUEE_BY_LANG: Record<Language, string[]> = {
  tr: [
    '1. KALİTE • 2. KALİTE • 3. KALİTE HAVLU & BORNOZ ÇEŞİTLERİ',
    'TOPTAN & PERAKENDE HAVLU (50x90 • 70x140 • 90x150) & OTEL HAVLUSU',
    'YETİŞKİN BÜYÜK BORNOZ (S-XXL) & ÇOCUK BORNOZU',
    'ÇİZGİLİ SATEN & PAMUK RANFORCE NEVRESİM TAKIMLARI & ÇARŞAF',
    'AYAK İZLİ BANYO PASPASI & SIVI GEÇİRMEZ YATAK KORUYUCU ALEZ',
    'İHRACAT FAZLASI KİLOLUK STOK HAVLULAR • 81 İLDE TESLİMAT',
  ],
  en: [
    '1ST, 2ND & 3RD QUALITY TOWELS & BATHROBES IN STOCK',
    'WHOLESALE & RETAIL TOWELS (50x90 • 70x140 • 90x150) & HOTEL TOWELS',
    'ADULT BATHROBES (S-XXL) & KIDS BATHROBE COLLECTION',
    'STRIPED SATEEN & COTTON RANFORCE DUVET COVER SETS & SHEETS',
    'FOOTPRINT BATH MATS & WATERPROOF MATTRESS PROTECTORS',
    'EXPORT-SURPLUS PER-KILO STOCK TOWELS • 81-PROVINCE DELIVERY',
  ],
  de: [
    'HANDTÜCHER & BADEMÄNTEL IN 1., 2. & 3. QUALITÄT AB LAGER',
    'GROSS- & EINZELHANDEL HANDTÜCHER (50x90 • 70x140 • 90x150)',
    'ERWACHSENEN- (S-XXL) & KINDERBADEMÄNTEL',
    'STREIFENSATIN- & BAUMWOLL-RANFORCE-BETTWÄSCHE & BETTLAKEN',
    'BADEMATTEN MIT FUSSMOTIV & WASSERDICHTE MATRATZENSCHONER',
    'EXPORTÜBERSCHUSS-LAGERHANDTÜCHER PRO KG • LANDESWEITER VERSAND',
  ],
  bg: [
    'ХАВЛИЕНИ КЪРПИ И ХАЛАТИ В 1-ВО, 2-РО И 3-ТО КАЧЕСТВО',
    'КЪРПИ НА ЕДРО И ДРЕБНО (50x90 • 70x140 • 90x150) И ХОТЕЛСКИ КЪРПИ',
    'ХАЛАТИ ЗА ВЪЗРАСТНИ (S-XXL) И ДЕТСКИ ХАЛАТИ',
    'РАИРАНИ САТЕНЕНИ И ПАМУЧНИ РАНФОРС СПАЛНИ КОМПЛЕКТИ И ЧАРШАФИ',
    'ПОСТЕЛКИ ЗА БАНЯ И НЕПРОМОКАЕМИ ПРОТЕКТОРИ ЗА МАТРАЦИ',
    'СТОКОВИ КЪРПИ НА КИЛОГРАМ • ДОСТАВКА В 81 ОБЛАСТИ',
  ],
};

const HERO_BADGE: LocalizedText = {
  tr: 'ASLANCAN TEKSTİL DENİZLİ • 1. 2. 3. KALİTE TOPTAN & PERAKENDE TEKSTİL',
  en: 'ASLANCAN TEXTILE DENIZLI • 1ST, 2ND, 3RD QUALITY WHOLESALE & RETAIL',
  de: 'ASLANCAN TEXTIL DENIZLI • 1., 2. & 3. QUALITÄT GROSS- & EINZELHANDEL',
  bg: 'АСЛАНДЖАН ТЕКСТИЛ ДЕНИЗЛИ • 1-ВО, 2-РО И 3-ТО КАЧЕСТВО НА ЕДРО И ДРЕБНО',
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

const TRUST_1: LocalizedText = {
  tr: '81 İlde Teslimat & Ambar Gönderimi',
  en: 'Delivery Across All 81 Provinces',
  de: 'Lieferung in alle 81 Provinzen',
  bg: 'Доставка във всички 81 области',
};

const TRUST_2: LocalizedText = {
  tr: '1. 2. 3. Kalite Toptan & Perakende Satış',
  en: '1st, 2nd, 3rd Quality Wholesale & Retail',
  de: '1., 2. & 3. Qualität Groß- & Einzelhandel',
  bg: '1-во, 2-ро и 3-то качество на едро и дребно',
};

const TRUST_3: LocalizedText = {
  tr: 'Çalışma Saatleri: 08:30 – 18:00',
  en: 'Working Hours: 08:30 – 18:00',
  de: 'Öffnungszeiten: 08:30 – 18:00',
  bg: 'Работно време: 08:30 – 18:00',
};

const LEDGER_HEADER: LocalizedText = {
  tr: 'DENİZLİ MERKEZ DEPO • GÜNLÜK STOK',
  en: 'DENIZLI CENTRAL WAREHOUSE • STOCK',
  de: 'ZENTRALLAGER DENIZLI • LAGERBESTAND',
  bg: 'ЦЕНТРАЛЕН СКЛАД ДЕНИЗЛИ • НАЛИЧНОСТ',
};

const LEDGER_SUB: LocalizedText = {
  tr: 'Aracı Komisyonu Olmadan Doğrudan Çıkış',
  en: 'Direct Factory-Gate Dispatch Without Middlemen',
  de: 'Direktversand ab Lager ohne Zwischenhändler',
  bg: 'Директна доставка без посредници',
};

const LEDGER_ROWS: { num: string; title: LocalizedText; detail: LocalizedText }[] = [
  {
    num: '01',
    title: {
      tr: '1. 2. 3. Kalite Çeşitlilik',
      en: '1st, 2nd & 3rd Grade Stock',
      de: '1., 2. & 3. Qualitätsstufen',
      bg: '1-во, 2-ро и 3-то качество',
    },
    detail: {
      tr: 'Vitrin, otel, ekonomik seri ve kiloluk ihracat fazlası',
      en: 'Retail display, hotel grade & per-kilo export surplus',
      de: 'Fachhandel, Hotelqualität & Exportüberschuss pro Kg',
      bg: 'За магазини, хотели и стокови партиди на кг',
    },
  },
  {
    num: '02',
    title: {
      tr: 'Tam Ebat & Beden Hazır',
      en: 'Full Dimensions & Sizes',
      de: 'Alle Größen & Formate ab Lager',
      bg: 'Всички размери на склад',
    },
    detail: {
      tr: '30x50 • 50x90 • 70x140 • 90x150 & S–XXL / 2–14 Yaş',
      en: '30x50 • 50x90 • 70x140 • 90x150 & S–XXL / Ages 2–14',
      de: '30x50 • 50x90 • 70x140 • 90x150 & S–XXL / 2–14 J.',
      bg: '30x50 • 50x90 • 70x140 • 90x150 и S–XXL / 2–14 г.',
    },
  },
  {
    num: '03',
    title: {
      tr: '81 İle Aynı Gün Sevkiyat',
      en: 'Same-Day 81-Province Freight',
      de: 'Täglicher Speditionsversand',
      bg: 'Ежедневна доставка в 81 области',
    },
    detail: {
      tr: 'Denizli Akçeşme’den anlaşmalı ambar ve kargo çıkışı',
      en: 'Daily partnered freight & cargo from Denizli Akcesme',
      de: 'Spedition & Paketversand ab Denizli Akcesme',
      bg: 'Спедиция и карго директно от Денизли Акчешме',
    },
  },
  {
    num: '04',
    title: {
      tr: 'Toptan & Adetli Esneklik',
      en: 'Wholesale & Retail Flexibility',
      de: 'Groß- & Einzelhandelsflexibilität',
      bg: 'Гъвкавост на едро и дребно',
    },
    detail: {
      tr: 'Mağaza, otel, yurt, kuaför, spor salonu & çeyiz',
      en: 'Stores, hotels, dorms, salons, gyms & bridal sets',
      de: 'Geschäfte, Hotels, Wohnheime, Salons & Fitness',
      bg: 'Магазини, хотели, общежития, салони и фитнеси',
    },
  },
];

const LEDGER_CTA: LocalizedText = {
  tr: 'Güncel Depo Fiyat Listesi İsteyin',
  en: 'Request Current Warehouse Price List',
  de: 'Aktuelle Lager-Preisliste anfordern',
  bg: 'Поискайте актуална ценова листа',
};

const Hero: React.FC<HeroProps> = ({ lang, onGoToContact }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const marqueeList = MARQUEE_BY_LANG[lang];

  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = true;
      vid.play().catch(() => {});
    }
  }, []);

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between bg-[#09090B] pt-24 sm:pt-28 overflow-hidden">
      {/* Continuous Textile Weaving Loom Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/textile-poster.jpg"
          className="w-full h-full object-cover object-center scale-[1.03]"
        >
          <source src="/videos/textile-hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/82 to-[#09090B]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/65" />
        <div className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[#D4AF7A]/14 blur-[135px] animate-luxury-aura" />
        <div className="pointer-events-none absolute bottom-16 right-10 w-[440px] h-[440px] rounded-full bg-[#C5A47E]/12 blur-[125px] animate-luxury-aura" />
      </div>

      {/* Main Content: Asymmetric Editorial 8/4 Split on Desktop */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* Left 8 Columns: Editorial Headline, Copy, Primary Actions & Trust Line */}
          <div className="lg:col-span-8 animate-editorial-in">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
              <span className="w-8 sm:w-11 h-[1.5px] bg-gradient-to-r from-[#D4AF7A] to-[#FFF6E5] shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.26em] text-gold-metallic">
                {HERO_BADGE[lang]}
              </span>
            </div>

            {lang === 'tr' && (
              <h1 className="font-luxury text-3xl sm:text-5xl xl:text-[58px] font-bold text-white tracking-tight leading-[1.12] sm:leading-[1.08] mb-5 sm:mb-6 drop-shadow-sm">
                Denizli’den Toptan & Perakende{' '}
                <span className="italic font-normal text-gold-metallic">
                  Havlu, Bornoz, Nevresim, Paspas ve Alez.
                </span>
              </h1>
            )}
            {lang === 'en' && (
              <h1 className="font-luxury text-3xl sm:text-5xl xl:text-[58px] font-bold text-white tracking-tight leading-[1.12] sm:leading-[1.08] mb-5 sm:mb-6 drop-shadow-sm">
                Wholesale & Retail{' '}
                <span className="italic font-normal text-gold-metallic">
                  Towels, Bathrobes, Bedding, Bath Mats & Protectors.
                </span>
              </h1>
            )}
            {lang === 'de' && (
              <h1 className="font-luxury text-3xl sm:text-5xl xl:text-[56px] font-bold text-white tracking-tight leading-[1.12] sm:leading-[1.08] mb-5 sm:mb-6 drop-shadow-sm">
                Groß- & Einzelhandel für{' '}
                <span className="italic font-normal text-gold-metallic">
                  Handtücher, Bademäntel, Bettwäsche, Matten & Schoner.
                </span>
              </h1>
            )}
            {lang === 'bg' && (
              <h1 className="font-luxury text-3xl sm:text-5xl xl:text-[54px] font-bold text-white tracking-tight leading-[1.14] sm:leading-[1.1] mb-5 sm:mb-6 drop-shadow-sm">
                Търговия на едро и дребно с{' '}
                <span className="italic font-normal text-gold-metallic">
                  кърпи, халати, спално бельо, постелки и протектори.
                </span>
              </h1>
            )}

            {lang === 'tr' && (
              <p className="text-sm sm:text-base xl:text-[17px] text-zinc-200 leading-relaxed mb-8 sm:mb-9 max-w-2xl font-normal">
                Denizli merkezli <strong className="text-white font-semibold">Aslancan Tekstil</strong> olarak;
                havlu ve bornoz satan mağazalara, büyük ve küçük tüm işletmelere, yurtlara ve otellere{' '}
                <strong className="text-[#E5C99B] font-semibold">1. kalite, 2. kalite ve 3. kalite</strong>{' '}
                seçenekleriyle el/yüz ve banyo havlusu (50x90, 70x140, 90x150), otel havlusu, yetişkin ve
                çocuk bornozu, nevresim takımları, ayak izli banyo paspası, sıvı geçirmez yatak alezi ve
                ihracat fazlası kiloluk stok havlu tedariği sağlıyoruz.
              </p>
            )}
            {lang === 'en' && (
              <p className="text-sm sm:text-base xl:text-[17px] text-zinc-200 leading-relaxed mb-8 sm:mb-9 max-w-2xl font-normal">
                Based in Denizli, <strong className="text-white font-semibold">Aslancan Textile</strong> supplies
                towel & bathrobe retailers, large and small businesses, dormitories, and hotels with{' '}
                <strong className="text-[#E5C99B] font-semibold">1st, 2nd, and 3rd quality</strong> hand and
                bath towels (50x90, 70x140, 90x150), hotel towels, adult & kids bathrobes, duvet cover sets,
                bath mats, waterproof mattress protectors, and per-kilo stock towels across all 81 provinces.
              </p>
            )}
            {lang === 'de' && (
              <p className="text-sm sm:text-base xl:text-[17px] text-zinc-200 leading-relaxed mb-8 sm:mb-9 max-w-2xl font-normal">
                Mit Sitz in Denizli beliefert <strong className="text-white font-semibold">Aslancan Textil</strong>{' '}
                Handtuch- und Bademantelhändler, große und kleine Betriebe, Wohnheime und Hotels mit{' '}
                <strong className="text-[#E5C99B] font-semibold">1., 2. und 3. Qualität</strong> Handtüchern
                (50x90, 70x140, 90x150), Hotelhandtüchern, Bademänteln, Bettwäsche-Sets, Badematten,
                wasserdichten Matratzenschonern und Kiloware direkt ab Lager.
              </p>
            )}
            {lang === 'bg' && (
              <p className="text-sm sm:text-base xl:text-[17px] text-zinc-200 leading-relaxed mb-8 sm:mb-9 max-w-2xl font-normal">
                Базирана в Денизли, <strong className="text-white font-semibold">Асланджан Текстил</strong>{' '}
                снабдява магазини за кърпи и халати, големи и малки предприятия, общежития и хотели с{' '}
                <strong className="text-[#E5C99B] font-semibold">1-во, 2-ро и 3-то качество</strong> хавлиени
                кърпи (50x90, 70x140, 90x150), хотелски кърпи, халати за възрастни и деца, спални комплекти,
                постелки за баня, непромокаеми протектори и стокови кърпи на килограм.
              </p>
            )}

            {/* 3 Action Buttons: Full-Width Touch-Friendly on Mobile, Side-by-Side on Tablet/Desktop */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch sm:items-center gap-3 sm:gap-3.5 mb-9 sm:mb-10">
              <a
                href="#urunler"
                className="luxury-shimmer inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 sm:py-4 rounded-lg bg-gold-metallic text-zinc-950 font-bold text-sm sm:text-[15px] transition-all shadow-[0_14px_35px_rgba(212,175,122,0.32)] hover:scale-[1.02] whitespace-nowrap shrink-0"
              >
                <span>{HERO_EXPLORE_BTN[lang]}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 sm:py-4 rounded-lg bg-white hover:bg-zinc-100 text-zinc-950 font-bold text-sm sm:text-[15px] transition-all shadow-lg hover:scale-[1.02] whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-[#9A743E] shrink-0" />
                <span>{HERO_CONTACT_BTN[lang]}</span>
              </button>

              <a
                href="tel:+905358235885"
                className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 sm:py-4 rounded-lg bg-[#09090B]/80 hover:bg-zinc-900 backdrop-blur-md text-white font-semibold text-sm sm:text-[15px] border border-[#D4AF7A]/40 hover:border-[#D4AF7A]/75 transition-all whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#D4AF7A] shrink-0" />
                <span>0535 823 58 85</span>
              </a>
            </div>

            {/* 3 Trust Items: Clean Architectural Bottom Rule (zero dangling dividers on wrap) */}
            <div className="border-t border-white/15 pt-5 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-y-2 sm:gap-x-5 text-xs xl:text-[13px] text-zinc-200">
              <span className="inline-flex items-center gap-2 font-semibold text-white sm:whitespace-nowrap">
                <Truck className="w-4 h-4 text-[#D4AF7A] shrink-0" />
                <span>{TRUST_1[lang]}</span>
              </span>
              <span className="inline-flex items-center gap-2 sm:whitespace-nowrap">
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#D4AF7A]/80 shrink-0" />
                <span>{TRUST_2[lang]}</span>
              </span>
              <span className="inline-flex items-center gap-2 sm:whitespace-nowrap">
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#D4AF7A]/80 shrink-0" />
                <span>{TRUST_3[lang]}</span>
              </span>
            </div>
          </div>

          {/* Right 4 Columns (Desktop): Architectural Denizli Factory Stock Ledger */}
          <aside className="hidden lg:block lg:col-span-4">
            <div className="rounded-xl bg-[#09090B]/82 backdrop-blur-xl border border-[#C5A47E]/35 shadow-[0_28px_70px_rgba(0,0,0,0.65)] overflow-hidden">
              <div className="px-6 py-5 border-b border-[#C5A47E]/25 bg-gradient-to-r from-[#D4AF7A]/12 via-transparent to-transparent">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D4AF7A]">
                  {LEDGER_HEADER[lang]}
                </p>
                <p className="font-luxury text-lg font-bold text-white mt-1 leading-snug">
                  {LEDGER_SUB[lang]}
                </p>
              </div>

              <div className="px-6 divide-y divide-white/10">
                {LEDGER_ROWS.map((row) => (
                  <div key={row.num} className="py-4 flex items-start gap-3.5">
                    <span className="font-luxury text-sm font-bold text-[#D4AF7A] pt-0.5 shrink-0">
                      {row.num}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm font-bold text-white leading-snug">
                        {row.title[lang]}
                      </span>
                      <span className="block text-xs text-zinc-300 mt-0.5 leading-relaxed">
                        {row.detail[lang]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-6 py-4 border-t border-[#C5A47E]/25 bg-white/[0.02]">
                <button
                  type="button"
                  onClick={onGoToContact}
                  className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-[#E5C99B] hover:text-white transition-colors group"
                >
                  <span>{LEDGER_CTA[lang]}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF7A] transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom Brand Marquee Ribbon */}
      <div className="relative z-10 w-full bg-[#09090B]/92 backdrop-blur-md border-t border-[#C5A47E]/30 py-3.5 overflow-hidden">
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
