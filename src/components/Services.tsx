import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ZoomIn,
  X,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  CATEGORY_TABS,
  productGroups,
  stokExpandedCards,
  ProductGroupItem,
  Language,
  LocalizedText,
} from '../data/productsData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useTiltSpotlight } from '../hooks/useKineticEffects';
import { CottonLoom3D } from './LuxuryIcons3D';

interface ServicesProps {
  lang: Language;
  onSelectProductForContact: (productSummary: string) => void;
}

const CATALOG_TAG: LocalizedText = {
  tr: '1. 2. 3. KALİTE KOLEKSİYON • TOPTAN & PERAKENDE',
  en: '1ST, 2ND & 3RD QUALITY • WHOLESALE & RETAIL',
  de: '1., 2. & 3. QUALITÄT • GROSS- & EINZELHANDEL',
  bg: '1-ВО, 2-РО И 3-ТО КАЧЕСТВО • НА ЕДРО И ДРЕБНО',
};

const CATALOG_TITLE: LocalizedText = {
  tr: 'Havlu, Bornoz, Nevresim, Paspas, Alez ve Kiloluk Stoklar',
  en: 'Towels, Bathrobes, Bedding, Mats, Protectors & Stock',
  de: 'Handtücher, Bademäntel, Bettwäsche, Matten & Kiloware',
  bg: 'Кърпи, халати, спално бельо, постелки, протектори и стока',
};

const OPTIONS_HEADER: LocalizedText = {
  tr: 'EBAT & BEDEN SEÇENEKLERİ',
  en: 'DIMENSIONS & SIZES',
  de: 'GRÖSSEN & FORMATE',
  bg: 'РАЗМЕРИ И ВАРИАНТИ',
};

const CARD_CTA: LocalizedText = {
  tr: 'Fiyat & Teklif İste',
  en: 'Request Price Quote',
  de: 'Preis anfragen',
  bg: 'Поискайте оферта',
};

const ZOOM_SINGLE: LocalizedText = {
  tr: 'Büyüt',
  en: 'Zoom',
  de: 'Vergrößern',
  bg: 'Увеличи',
};

const ZOOM_MULTI_UNIT: LocalizedText = {
  tr: 'Görsel',
  en: 'Photos',
  de: 'Fotos',
  bg: 'снимки',
};

const MODAL_CTA: LocalizedText = {
  tr: 'Bize Ulaşın & Fiyat Alın',
  en: 'Contact Us & Get Quote',
  de: 'Kontakt & Preisangebot',
  bg: 'Поискайте ценова оферта',
};

const PRODUCT_GUIDE_URLS: Record<
  string,
  { href: string; label: string; extraHref?: string; extraLabel?: string }
> = {
  'havlu-grubu': {
    href: '/denizli-toptan-havlu.html',
    label: 'Havlu Rehberi',
    extraHref: '/denizli-otel-havlusu.html',
    extraLabel: 'Otel Havlusu',
  },
  'bornoz-grubu': {
    href: '/denizli-toptan-bornoz.html',
    label: 'Bornoz Rehberi',
    extraHref: '/denizli-cocuk-bornozu-toptan.html',
    extraLabel: 'Çocuk Bornozu',
  },
  'nevresim-takimlari-grubu': {
    href: '/denizli-nevresim-takimi-carsaf.html',
    label: 'Nevresim & Çarşaf',
  },
  'paspas-ve-sivi-gecirmez-alez': {
    href: '/denizli-banyo-paspasi-sivi-gecirmez-alez.html',
    label: 'Paspas & Alez',
    extraHref: '/denizli-sivi-gecirmez-alez-toptan.html',
    extraLabel: 'Alez Toptan',
  },
  'ev-tekstili-grubu': {
    href: '/denizli-ev-tekstili-masa-ortusu.html',
    label: 'Ev Tekstili',
    extraHref: '/denizli-ev-havlusu-toptan.html',
    extraLabel: 'Ev Havlusu',
  },
  'stok-kiloluk-havlular': {
    href: '/denizli-kiloluk-stok-havlu.html',
    label: 'Kiloluk Havlu',
    extraHref: '/denizli-toptan-havlu-fiyatlari-2026.html',
    extraLabel: '2026 Fiyatları',
  },
  'stok-kiloluk-3-kalite': {
    href: '/denizli-kiloluk-stok-havlu.html',
    label: '3. Kalite Kiloluk',
    extraHref: '/denizli-toptan-havlu-fiyatlari-2026.html',
    extraLabel: '2026 Fiyatları',
  },
  'stok-kiloluk-havlu-paketli': {
    href: '/denizli-kiloluk-stok-havlu.html',
    label: 'Kiloluk Havlu',
  },
  'stok-kiloluk-havlu-kabartmali': {
    href: '/denizli-kiloluk-stok-havlu.html',
    label: 'Kiloluk Havlu',
  },
  'stok-kiloluk-havlu-bordurlu': {
    href: '/denizli-kiloluk-stok-havlu.html',
    label: 'Kiloluk Havlu',
  },
};

interface DirectoryLinkItem {
  href: string;
  title: string;
  meta: string;
}

interface DirectoryGroup {
  num: string;
  title: LocalizedText;
  items: DirectoryLinkItem[];
}

const DIRECTORY_EYEBROW: LocalizedText = {
  tr: 'DETAYLI ÜRÜN & ALIM REHBERLERİ',
  en: 'DETAILED PRODUCT & BUYING GUIDES',
  de: 'PRODUKT- & EINKAUFSRATGEBER',
  bg: 'ПОДРОБНИ ПРОДУКТОВИ РЪКОВОДСТВА',
};

const DIRECTORY_HEADING: LocalizedText = {
  tr: 'Kategori Sayfaları ve Toptan Rehberler',
  en: 'Category Pages & Wholesale Guides',
  de: 'Kategorieseiten & Großhandels-Ratgeber',
  bg: 'Категории и ръководства за търговия на едро',
};

const DIRECTORY_SUBTITLE: LocalizedText = {
  tr: 'Ölçü, GSM gramaj, kalite sınıfı ve 2026 toptan alım detaylarını ilgili sayfalardan inceleyin.',
  en: 'Explore dimensions, GSM weights, quality grades and wholesale supply guides by category.',
  de: 'Entdecken Sie Maße, GSM-Gewichte, Qualitätsstufen und Großhandels-Ratgeber nach Kategorie.',
  bg: 'Разгледайте размери, GSM грамаж, класове качество и ръководства за доставки на едро.',
};

const DIRECTORY_CTA: LocalizedText = {
  tr: 'Toplu Fiyat Teklifi Al',
  en: 'Request Bulk Quote',
  de: 'Großhandelsangebot',
  bg: 'Поискайте оферта на едро',
};

const DIRECTORY_GROUPS: DirectoryGroup[] = [
  {
    num: '01',
    title: {
      tr: 'Havlu & Bornoz Serileri',
      en: 'Towel & Bathrobe Series',
      de: 'Handtuch- & Bademantel-Serien',
      bg: 'Серии кърпи и халати',
    },
    items: [
      {
        href: '/denizli-toptan-havlu.html',
        title: 'Denizli Toptan Havlu',
        meta: '50×90, 70×140, 90×150 • 1. 2. 3. Kalite',
      },
      {
        href: '/denizli-ev-havlusu-toptan.html',
        title: 'Denizli Ev Havlusu Toptan',
        meta: 'Günlük kullanım & çeyizlik seriler',
      },
      {
        href: '/denizli-toptan-bornoz.html',
        title: 'Denizli Toptan Bornoz & Bornoz Takımı',
        meta: 'S–XXL şal yaka, kimono & 6–14 parça setler',
      },
      {
        href: '/denizli-cocuk-bornozu-toptan.html',
        title: 'Toptan Çocuk Bornozu',
        meta: '2–14 yaş kapüşonlu & şal yaka',
      },
      {
        href: '/denizli-hamam-spa-plaj-havlusu.html',
        title: 'Hamam, Spa & Plaj Havlusu',
        meta: '90×150 battal • 550–750 GSM',
      },
      {
        href: '/denizli-kiloluk-stok-havlu.html',
        title: 'Denizli Kilo ile Havlu & Stok',
        meta: 'Tartı bazlı 1A, 2. & 3. kalite partiler',
      },
    ],
  },
  {
    num: '02',
    title: {
      tr: 'Otel, İşletme & Yatak',
      en: 'Hotel, Business & Bedding',
      de: 'Hotel, Gewerbe & Bettwäsche',
      bg: 'Хотел, бизнес и спално бельо',
    },
    items: [
      {
        href: '/denizli-otel-havlusu.html',
        title: 'Denizli Otel Havlusu',
        meta: '20/2 ring & 16/1 • 450–600 GSM',
      },
      {
        href: '/kuafor-berber-spor-salonu-havlusu.html',
        title: 'Kuaför, Berber & Spor Havlusu',
        meta: 'Sık yıkamaya dayanıklı seriler',
      },
      {
        href: '/antalya-mugla-izmir-otel-tekstili.html',
        title: 'Antalya, Muğla & İzmir Otel Tekstili',
        meta: 'Ege & Akdeniz hızlı sevkiyat',
      },
      {
        href: '/denizli-nevresim-takimi-carsaf.html',
        title: 'Nevresim Takımı, Çarşaf & Kumaş',
        meta: '240 cm saten, akfil, ranforce & 30 cm fitted',
      },
      {
        href: '/denizli-banyo-paspasi-sivi-gecirmez-alez.html',
        title: '50×70 Ayak İzli Paspas & Alez',
        meta: 'Otel & ev tipi %100 pamuk paspaslar',
      },
      {
        href: '/denizli-sivi-gecirmez-alez-toptan.html',
        title: 'Sıvı Geçirmez Yatak Alezi',
        meta: '90×200 – 180×200 nefes alan membran',
      },
    ],
  },
  {
    num: '03',
    title: {
      tr: 'Çeyiz, Fiyat & Rehberler',
      en: 'Trousseau, Prices & Guides',
      de: 'Aussteuer, Preise & Ratgeber',
      bg: 'Чеиз, цени и ръководства',
    },
    items: [
      {
        href: '/denizli-toptan-havlu-fiyatlari-2026.html',
        title: '2026 Denizli Havlu Bornoz Fiyatları',
        meta: 'Kalite, gramaj ve depo TL fiyat rehberi',
      },
      {
        href: '/50x90-70x140-havlu-gsm-rehberi.html',
        title: '50×90 & 70×140 GSM Gramaj Rehberi',
        meta: 'İplik tipi ve ağırlık karşılaştırması',
      },
      {
        href: '/denizli-tekstil-toptancilari.html',
        title: 'Denizli Tekstil Toptancıları',
        meta: 'Akçeşme merkez depo & doğrudan alım',
      },
      {
        href: '/denizlide-ucuz-havlu-bornoz-nereden-alinir.html',
        title: 'Denizli’de Uygun Havlu & Bornoz',
        meta: '1. 2. 3. kalite fabrika çıkışı rehberi',
      },
      {
        href: '/denizli-ceyiz-toptancilari.html',
        title: 'Denizli Çeyiz Toptancıları',
        meta: 'Mağaza ve gelin bohçası paket serileri',
      },
      {
        href: '/denizli-ev-tekstili-masa-ortusu.html',
        title: 'Toptan Ev Tekstili Denizli & Masa Örtüsü',
        meta: 'Leke tutmaz seri, çeyiz & koruyucular',
      },
    ],
  },
];

const DirectoryColumnCard: React.FC<{ group: DirectoryGroup; lang: Language }> = ({
  group,
  lang,
}) => {
  const { ref, tiltHandlers } = useTiltSpotlight<HTMLDivElement>(2.5);

  return (
    <div
      ref={ref}
      {...tiltHandlers}
      className="tilt-spotlight-card bg-white rounded-2xl border border-zinc-200/90 hover:border-[#C5A47E] shadow-[0_12px_36px_-18px_rgba(24,24,27,0.1)] hover:shadow-[0_24px_50px_-18px_rgba(154,116,62,0.22)] flex flex-col overflow-hidden"
    >
      <div aria-hidden="true" className="spotlight-glow" />

      <div className="relative z-10 px-6 py-4 bg-[#FAF8F4] border-b border-zinc-200/80 flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-3 min-w-0">
          <span className="tabular-nums-editorial font-luxury text-xl font-bold text-[#9A743E] shrink-0">
            {group.num}
          </span>
          <h4 className="font-luxury text-base sm:text-[17px] font-bold text-zinc-900 leading-snug truncate">
            {group.title[lang]}
          </h4>
        </div>
        <span className="w-6 h-[1.5px] bg-[#C5A47E]/70 shrink-0" aria-hidden="true" />
      </div>

      <ul className="relative z-10 p-2.5 divide-y divide-zinc-100 flex-1">
        {group.items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="group/link flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl hover:bg-[#FAF7F2] transition-colors duration-200"
            >
              <div className="min-w-0">
                <span className="block text-[13.5px] font-semibold text-zinc-900 group-hover/link:text-[#8A6530] group-hover/link:translate-x-0.5 transition-all leading-snug">
                  {item.title}
                </span>
                <span className="block text-[11px] text-zinc-500 mt-0.5 leading-snug">
                  {item.meta}
                </span>
              </div>
              <span className="w-7 h-7 rounded-full border border-zinc-200 bg-white group-hover/link:border-[#C5A47E] group-hover/link:bg-[#09090B] group-hover/link:text-[#E5C99B] text-zinc-400 flex items-center justify-center shrink-0 transition-all duration-200">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

interface ProductTiltCardProps {
  product: ProductGroupItem;
  lang: Language;
  currentIdx: number;
  activeImgIdx: number;
  onSelectSub: (idx: number) => void;
  onSelectImg: (idx: number) => void;
  onOpenLightbox: (initialIdx: number) => void;
  onRequestProduct: () => void;
}

const ProductTiltCard: React.FC<ProductTiltCardProps> = ({
  product,
  lang,
  currentIdx,
  activeImgIdx,
  onSelectSub,
  onSelectImg,
  onOpenLightbox,
  onRequestProduct,
}) => {
  const { ref, tiltHandlers } = useTiltSpotlight<HTMLDivElement>(4.5);
  const gallery = product.images && product.images.length > 0 ? product.images : [product.image];
  const currentImgSrc = gallery[activeImgIdx] || product.image;
  const isExpandedStockCard =
    product.categoryKey === 'stok' && product.id !== 'stok-kiloluk-havlular';

  return (
    <div
      ref={ref}
      {...tiltHandlers}
      className="tilt-spotlight-card group bg-white rounded-xl border border-zinc-200/90 hover:border-[#C5A47E] overflow-hidden flex flex-col justify-between hover:shadow-[0_24px_55px_-16px_rgba(154,116,62,0.24)]"
    >
      <div aria-hidden="true" className="spotlight-glow" />

      <div className="relative z-10">
        {/* Framed Warm-Stone Studio Photography Matte (16:10) */}
        <div className="p-2 bg-[#FAF8F5] border-b border-zinc-200/90">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#09090B]">
            {product.id === 'stok-kiloluk-havlular' && gallery.length >= 3 ? (
              <div className="w-full h-full grid grid-cols-3 gap-1 bg-zinc-950">
                {gallery.slice(0, 3).map((imgUrl, gIdx) => (
                  <div
                    key={imgUrl}
                    onClick={() => onOpenLightbox(gIdx)}
                    className="relative w-full h-full overflow-hidden cursor-pointer group/tile"
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.title[lang]} - ${gIdx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover/tile:scale-110 transition-transform duration-700"
                    />
                    <div className="tabular-nums-editorial absolute top-2 left-2 bg-zinc-950/80 text-[#E5C99B] text-[10px] font-bold px-1.5 py-0.5 rounded border border-white/15">
                      {gIdx + 1}/{gallery.length}
                    </div>
                  </div>
                ))}
              </div>
            ) : isExpandedStockCard ? (
              <div
                onClick={() => onOpenLightbox(activeImgIdx)}
                className="relative w-full h-full cursor-pointer flex items-center justify-center overflow-hidden"
              >
                <img
                  src={currentImgSrc}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-125 blur-md opacity-45"
                />
                <img
                  src={currentImgSrc}
                  alt={product.title[lang]}
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 h-full w-auto object-contain group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ) : (
              <div onClick={() => onOpenLightbox(activeImgIdx)} className="w-full h-full cursor-pointer">
                <img
                  src={currentImgSrc}
                  alt={product.title[lang]}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${
                    currentImgSrc.includes('bornoz-vitrin') ? 'object-top' : 'object-center'
                  } group-hover:scale-105 transition-transform duration-700`}
                />
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-transparent opacity-85 group-hover:opacity-65 transition-opacity" />

            {gallery.length > 1 && product.id !== 'stok-kiloluk-havlular' && (
              <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-zinc-950/80 backdrop-blur-sm p-1 rounded-lg border border-white/15">
                {gallery.slice(0, 4).map((thumb, tIdx) => (
                  <button
                    key={thumb}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectImg(tIdx);
                    }}
                    className={`w-7 h-7 rounded overflow-hidden border transition-all ${
                      activeImgIdx === tIdx
                        ? 'border-[#D4AF7A] scale-105'
                        : 'border-white/20 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={thumb} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
                {gallery.length > 4 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenLightbox(4);
                    }}
                    className="w-7 h-7 rounded bg-zinc-900/90 border border-[#D4AF7A]/50 text-[#E5C99B] text-[10px] font-bold flex items-center justify-center hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors tabular-nums-editorial"
                    aria-label={`+${gallery.length - 4}`}
                  >
                    +{gallery.length - 4}
                  </button>
                )}
              </div>
            )}

            <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 z-20 flex items-center justify-between text-white">
              <span className="tabular-nums-editorial text-xs font-bold tracking-widest uppercase text-[#E5C99B]">
                {product.num} • {product.categoryName[lang]}
              </span>
              <button
                type="button"
                onClick={() => onOpenLightbox(activeImgIdx)}
                className="pointer-events-auto inline-flex items-center gap-1 text-[11px] font-medium bg-zinc-950/85 backdrop-blur-sm px-2.5 py-1 rounded border border-white/15 hover:border-[#D4AF7A]"
              >
                <ZoomIn className="w-3.5 h-3.5 text-[#D4AF7A]" />
                <span>
                  {gallery.length > 1
                    ? `${gallery.length} ${ZOOM_MULTI_UNIT[lang]}`
                    : ZOOM_SINGLE[lang]}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 pb-4">
          <h3 className="font-luxury text-xl font-bold text-zinc-900 mb-2 leading-snug">
            {product.title[lang]}
          </h3>
          <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2">
            {product.desc[lang]}
          </p>

          <div>
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500 mb-2">
              {OPTIONS_HEADER[lang]}
            </span>
            <div className="flex flex-col gap-1.5">
              {product.subItems.map((sub, idx) => {
                const isSelected = currentIdx === idx;
                return (
                  <button
                    key={sub.label.tr}
                    type="button"
                    onClick={() => onSelectSub(idx)}
                    className={`w-full px-3 py-2 rounded-lg border text-left transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 ${
                      isSelected
                        ? 'bg-[#09090B] text-white border-[#09090B] shadow-sm'
                        : 'bg-[#FAF8F5] text-zinc-800 border-zinc-200 hover:border-[#C5A47E]'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-2 min-w-0">
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 sm:mt-0 ${
                          isSelected ? 'text-[#D4AF7A]' : 'text-zinc-400'
                        }`}
                      />
                      <span className="text-xs font-semibold leading-snug">{sub.label[lang]}</span>
                    </div>
                    <span
                      className={`text-[10px] shrink-0 font-medium pl-5 sm:pl-0 ${
                        isSelected ? 'text-[#E5C99B]' : 'text-zinc-500'
                      }`}
                    >
                      {sub.spec[lang]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="relative z-10 px-5 sm:px-6 pb-5 sm:pb-6 pt-2 space-y-2.5">
        <button
          type="button"
          onClick={onRequestProduct}
          className="luxury-shimmer w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gold-metallic text-zinc-950 text-xs sm:text-sm font-bold transition-all shadow-[0_8px_20px_rgba(212,175,122,0.25)] hover:scale-[1.01]"
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>{CARD_CTA[lang]}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>

        {PRODUCT_GUIDE_URLS[product.id] && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
            <a
              href={PRODUCT_GUIDE_URLS[product.id].href}
              className="font-semibold text-zinc-700 hover:text-[#9A743E] transition-colors inline-flex items-center gap-1 underline decoration-zinc-300 hover:decoration-[#9A743E] underline-offset-4"
            >
              <span>{PRODUCT_GUIDE_URLS[product.id].label}</span>
              <ArrowRight className="w-3 h-3 shrink-0" />
            </a>
            {PRODUCT_GUIDE_URLS[product.id].extraHref && (
              <a
                href={PRODUCT_GUIDE_URLS[product.id].extraHref}
                className="font-semibold text-[#9A743E] hover:text-zinc-950 transition-colors inline-flex items-center gap-1 underline decoration-[#C5A47E]/60 underline-offset-4"
              >
                <span>{PRODUCT_GUIDE_URLS[product.id].extraLabel}</span>
                <ArrowRight className="w-3 h-3 shrink-0" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const Services: React.FC<ServicesProps> = ({ lang, onSelectProductForContact }) => {
  const sectionRef = useScrollReveal<HTMLElement>();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedSubIdx, setSelectedSubIdx] = useState<Record<string, number>>({});
  const [cardImageIdx, setCardImageIdx] = useState<Record<string, number>>({});
  const [previewProduct, setPreviewProduct] = useState<ProductGroupItem | null>(null);
  const [previewImgIdx, setPreviewImgIdx] = useState<number>(0);

  const filteredGroups =
    activeCategory === 'all'
      ? productGroups
      : activeCategory === 'stok'
        ? stokExpandedCards
        : productGroups.filter((item) => item.categoryKey === activeCategory);

  const handleRequestProduct = (product: ProductGroupItem, subIndex?: number) => {
    const idx = subIndex ?? selectedSubIdx[product.id] ?? 0;
    const chosenSub = product.subItems[idx] || product.subItems[0];
    const summary = `${product.title[lang]} — ${chosenSub.label[lang]}`;
    onSelectProductForContact(summary);
  };

  const openLightbox = (product: ProductGroupItem, initialImgIdx = 0) => {
    setPreviewProduct(product);
    setPreviewImgIdx(initialImgIdx);
  };

  useEffect(() => {
    if (!previewProduct) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const modalImages =
      previewProduct.images && previewProduct.images.length > 0
        ? previewProduct.images
        : [previewProduct.image];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewProduct(null);
      } else if (e.key === 'ArrowRight' && modalImages.length > 1) {
        setPreviewImgIdx((prev) => (prev + 1) % modalImages.length);
      } else if (e.key === 'ArrowLeft' && modalImages.length > 1) {
        setPreviewImgIdx((prev) => (prev - 1 + modalImages.length) % modalImages.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewProduct]);

  return (
    <section
      ref={sectionRef}
      id="urunler"
      className="py-16 sm:py-24 bg-[#F6F3EC] bg-linen-weave border-t border-zinc-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stacked Full-Width Editorial Header + Single-Row 5-Tab Filter Strip */}
        <div className="mb-10 sm:mb-12" data-reveal="">
          <div className="flex items-center gap-3 mb-3">
            <span className="gold-rule-draw w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#9A743E]">
              {CATALOG_TAG[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4 max-w-4xl">
              <CottonLoom3D className="hidden sm:block w-14 h-14 shrink-0 mt-0.5" />
              <h2
                data-reveal="clip"
                className="font-luxury text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight leading-[1.14]"
              >
                {CATALOG_TITLE[lang]}
              </h2>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-1.5 no-scrollbar flex-nowrap -mx-4 px-4 sm:mx-0 sm:px-0">
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCategory(tab.key)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#09090B] text-[#E5C99B] border-[#C5A47E] shadow-md'
                        : 'bg-white text-zinc-700 border-zinc-300/90 hover:border-[#C5A47E] hover:text-zinc-950'
                    }`}
                  >
                    {tab.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-Column Interactive 3D-Tilt & Cursor-Spotlight Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
          {filteredGroups.map((product) => (
            <ProductTiltCard
              key={product.id}
              product={product}
              lang={lang}
              currentIdx={selectedSubIdx[product.id] ?? 0}
              activeImgIdx={cardImageIdx[product.id] ?? 0}
              onSelectSub={(idx) =>
                setSelectedSubIdx((prev) => ({
                  ...prev,
                  [product.id]: idx,
                }))
              }
              onSelectImg={(idx) =>
                setCardImageIdx((prev) => ({
                  ...prev,
                  [product.id]: idx,
                }))
              }
              onOpenLightbox={(initialIdx) => openLightbox(product, initialIdx)}
              onRequestProduct={() => handleRequestProduct(product)}
            />
          ))}
        </div>

        {/* Harmonious Light Warm-Ivory 3×6 Editorial Directory (All 18 Exact SEO Links, Symmetrical Balance) */}
        <div data-reveal="" className="mt-16 pt-14 border-t border-zinc-300/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-2.5">
                <span className="gold-rule-draw w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A743E]">
                  {DIRECTORY_EYEBROW[lang]}
                </p>
              </div>
              <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight leading-snug">
                {DIRECTORY_HEADING[lang]}
              </h3>
              <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
                {DIRECTORY_SUBTITLE[lang]}
              </p>
            </div>
            <a
              href="#iletisim"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#09090B] hover:bg-zinc-800 text-[#E5C99B] border border-[#C5A47E]/40 text-xs font-semibold transition-all shadow-sm whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>{DIRECTORY_CTA[lang]}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {DIRECTORY_GROUPS.map((group) => (
              <DirectoryColumnCard key={group.num} group={group} lang={lang} />
            ))}
          </div>
        </div>
      </div>

      {/* Product Lightbox Modal */}
      {previewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewProduct.title[lang]}
          onClick={() => setPreviewProduct(null)}
          className="fixed inset-0 z-50 bg-[#09090B]/[0.88] backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in bg-[#09090B] border border-[#C5A47E]/45 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            {(() => {
              const modalImages =
                previewProduct.images && previewProduct.images.length > 0
                  ? previewProduct.images
                  : [previewProduct.image];
              const activeModalSrc = modalImages[previewImgIdx] || previewProduct.image;

              return (
                <>
                  <div className="relative aspect-[16/10] w-full bg-zinc-900 flex items-center justify-center">
                    <img
                      src={activeModalSrc}
                      alt={previewProduct.title[lang]}
                      className="max-h-full max-w-full object-contain"
                    />
                    {modalImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewImgIdx(
                              (prev) => (prev - 1 + modalImages.length) % modalImages.length
                            )
                          }
                          className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-zinc-950/80 text-white hover:text-[#D4AF7A] border border-white/20"
                          aria-label="Previous"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewImgIdx((prev) => (prev + 1) % modalImages.length)
                          }
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-zinc-950/80 text-white hover:text-[#D4AF7A] border border-white/20"
                          aria-label="Next"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setPreviewProduct(null)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-zinc-950/80 text-white hover:text-[#D4AF7A] border border-white/20"
                      aria-label="Close"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {modalImages.length > 1 && (
                    <div className="bg-zinc-900 px-6 py-3 flex items-center justify-center flex-wrap gap-2.5 border-t border-white/10">
                      {modalImages.map((mSrc, mIdx) => (
                        <button
                          key={mSrc}
                          type="button"
                          onClick={() => setPreviewImgIdx(mIdx)}
                          className={`w-14 h-11 rounded-lg overflow-hidden border-2 transition-all ${
                            previewImgIdx === mIdx
                              ? 'border-[#D4AF7A] scale-105'
                              : 'border-white/20 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={mSrc} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              );
            })()}

            <div className="p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <span className="text-xs font-bold text-[#D4AF7A] uppercase tracking-wider">
                  {previewProduct.num} • {previewProduct.categoryName[lang]}
                </span>
                <h4 className="font-luxury text-2xl font-bold mt-1">
                  {previewProduct.title[lang]}
                </h4>
                <p className="text-xs text-zinc-300 mt-1">{previewProduct.desc[lang]}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const prod = previewProduct;
                  setPreviewProduct(null);
                  handleRequestProduct(prod, 0);
                }}
                className="px-5 py-3 rounded-lg bg-gold-metallic text-zinc-950 font-bold text-xs whitespace-nowrap shrink-0"
              >
                {MODAL_CTA[lang]}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
