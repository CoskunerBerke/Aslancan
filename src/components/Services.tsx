import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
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

interface ServicesProps {
  lang: Language;
  onSelectProductForContact: (productSummary: string) => void;
}

const CATALOG_TAG: LocalizedText = {
  tr: '1. 2. 3. KALİTE ÜRÜN GRUPLARI • TOPTAN & PERAKENDE KATALOĞU',
  en: '1ST, 2ND, 3RD QUALITY PRODUCT GROUPS • WHOLESALE & RETAIL CATALOG',
  de: '1., 2. & 3. QUALITÄT PRODUKTGRUPPEN • GROSS- & EINZELHANDELSKATALOG',
  bg: 'ПРОДУКТОВИ ГРУПИ 1-ВО, 2-РО И 3-ТО КАЧЕСТВО • НА ЕДРО И ДРЕБНО',
};

const CATALOG_TITLE: LocalizedText = {
  tr: 'Havlu, Bornoz, Nevresim Takımı, Paspas, Sıvı Geçirmez Alez ve Kiloluk Stok Havlular',
  en: 'Towels, Bathrobes, Duvet Cover Sets, Bath Mats, Waterproof Protectors & Per-Kg Stock Towels',
  de: 'Handtücher, Bademäntel, Bettwäsche-Sets, Badematten, Matratzenschoner & Lagerhandtücher pro Kg',
  bg: 'Кърпи, халати, спални комплекти, постелки за баня, непромокаеми протектори и стокови кърпи на кг',
};

const CARD_BADGE: LocalizedText = {
  tr: 'DENİZLİ ÜRETİM • 1. 2. 3. KALİTE • 81 İLDE TESLİMAT',
  en: 'DENIZLI PRODUCTION • 1ST, 2ND, 3RD GRADE • 81-PROVINCE DELIVERY',
  de: 'DENIZLI HERSTELLUNG • 1. 2. 3. WAHL • VERSAND IN 81 PROVINZEN',
  bg: 'ПРОИЗВОДСТВО ДЕНИЗЛИ • 1, 2, 3 КАЧЕСТВО • 81 ОБЛАСТИ',
};

const OPTIONS_HEADER: LocalizedText = {
  tr: 'ÜRÜN SEÇENEKLERİ & EBAT / BEDEN LİSTESİ:',
  en: 'PRODUCT OPTIONS & DIMENSIONS / SIZES:',
  de: 'PRODUKTOPTIONEN & GRÖSSEN / MASSE:',
  bg: 'ВАРИАНТИ НА ПРОДУКТА И РАЗМЕРИ:',
};

const CARD_CTA: LocalizedText = {
  tr: 'Bize Ulaşın & Bu Ürünü İsteyin',
  en: 'Contact Us & Request This Product',
  de: 'Kontakt & Produkt anfragen',
  bg: 'Свържете се с нас и поръчайте',
};

const ZOOM_SINGLE: LocalizedText = {
  tr: 'Büyüt',
  en: 'Zoom',
  de: 'Vergrößern',
  bg: 'Увеличи',
};

const ZOOM_MULTI: LocalizedText = {
  tr: '3 Görseli İncele',
  en: 'View 3 Photos',
  de: '3 Fotos ansehen',
  bg: 'Виж 3 снимки',
};

const MODAL_CTA: LocalizedText = {
  tr: 'Bize Ulaşın & Fiyat Alın',
  en: 'Contact Us & Get Quote',
  de: 'Kontakt & Preisangebot',
  bg: 'Поискайте ценова оферта',
};

const PRODUCT_GUIDE_URLS: Record<string, { href: string; label: string; extraHref?: string; extraLabel?: string }> = {
  'havlu-grubu': {
    href: '/denizli-toptan-havlu.html',
    label: 'Havlu Ebat & Fiyat Rehberi',
    extraHref: '/denizli-otel-havlusu.html',
    extraLabel: 'Otel Havlusu Rehberi',
  },
  'bornoz-grubu': {
    href: '/denizli-toptan-bornoz.html',
    label: 'Bornoz Beden & Fiyat Rehberi',
    extraHref: '/denizli-cocuk-bornozu-toptan.html',
    extraLabel: 'Çocuk Bornozu Rehberi',
  },
  'nevresim-takimlari-grubu': {
    href: '/denizli-nevresim-takimi-carsaf.html',
    label: 'Nevresim Ölçü & Fiyat Rehberi',
  },
  'paspas-ve-sivi-gecirmez-alez': {
    href: '/denizli-banyo-paspasi-sivi-gecirmez-alez.html',
    label: 'Paspas & Alez Rehberi',
    extraHref: '/denizli-sivi-gecirmez-alez-toptan.html',
    extraLabel: 'Sıvı Geçirmez Alez Toptan',
  },
  'ev-tekstili-grubu': {
    href: '/denizli-ev-tekstili-masa-ortusu.html',
    label: 'Ev Tekstili & Masa Örtüsü',
    extraHref: '/denizli-ev-havlusu-toptan.html',
    extraLabel: 'Ev Havlusu Rehberi',
  },
  'stok-kiloluk-havlular': {
    href: '/denizli-kiloluk-stok-havlu.html',
    label: 'Kiloluk Stok Havlu Fiyat Rehberi',
    extraHref: '/denizli-toptan-havlu-fiyatlari-2026.html',
    extraLabel: '2026 Fiyat Rehberi',
  },
  'stok-kiloluk-havlu-paketli': {
    href: '/denizli-kiloluk-stok-havlu.html',
    label: 'Kiloluk Stok Havlu Fiyat Rehberi',
  },
  'stok-kiloluk-havlu-kabartmali': {
    href: '/denizli-kiloluk-stok-havlu.html',
    label: 'Kiloluk Stok Havlu Fiyat Rehberi',
  },
  'stok-kiloluk-havlu-bordurlu': {
    href: '/denizli-kiloluk-stok-havlu.html',
    label: 'Kiloluk Stok Havlu Fiyat Rehberi',
  },
};

interface HubDirectoryItem {
  num: string;
  href: string;
  eyebrow: string;
  title: string;
  desc: string;
}

const CORE_PRODUCT_HUBS: HubDirectoryItem[] = [
  {
    num: '01',
    href: '/denizli-toptan-havlu.html',
    eyebrow: 'HAVLU GRUBU',
    title: 'Denizli Toptan Havlu (50x90, 70x140, 90x150)',
    desc: 'Mağaza, toptancı ve işletmeler için 1., 2. ve 3. kalite %100 pamuk el/yüz, banyo ve battal havlu teknik tablosu.',
  },
  {
    num: '02',
    href: '/denizli-otel-havlusu.html',
    eyebrow: 'DENİZLİ OTEL HAVLUSU',
    title: 'Denizli Otel Havlusu (20/2 Ring & 16/1 Çift Dikişli)',
    desc: 'Endüstriyel yıkamaya ve ağartıcıya dayanıklı 450–600 GSM optik beyaz otel havlusu ve 50x70 ayak havlusu rehberi.',
  },
  {
    num: '03',
    href: '/denizli-toptan-bornoz.html',
    eyebrow: 'YETİŞKİN & ÇOCUK BORNOZ',
    title: 'Denizli Toptan Bornoz (S–XXL & 2–14 Yaş)',
    desc: 'Şal yaka, kimono ve kapüşonlu %100 Denizli pamuğu 1., 2. ve 3. kalite yetişkin büyük beden ve çocuk bornozları.',
  },
  {
    num: '04',
    href: '/denizli-nevresim-takimi-carsaf.html',
    eyebrow: 'NEVRESİM TAKIMI & ÇARŞAF',
    title: 'Toptan Nevresim Takımı & Lastikli Çarşaf',
    desc: 'Tek ve çift kişilik 83/120 tel çizgili saten, pamuk ranforce nevresim takımları, fitted/düz çarşaf ve yastık kılıfı.',
  },
  {
    num: '05',
    href: '/denizli-banyo-paspasi-sivi-gecirmez-alez.html',
    eyebrow: 'BANYO PASPASI & ALEZ',
    title: '50x70 Ayak İzli Paspas & Sıvı Geçirmez Alez',
    desc: 'Yüksek gramajlı ayak izli Yunan bordürlü banyo paspasları ve nefes alan membranlı sıvı geçirmez yatak koruyucular.',
  },
  {
    num: '06',
    href: '/denizli-kiloluk-stok-havlu.html',
    eyebrow: 'KİLOLUK STOK HAVLU',
    title: 'İhracat Fazlası & 1. 2. 3. Kalite Kiloluk Havlu',
    desc: 'Kampanya reyonu, mağaza ve toptancılar için tartı bazlı yüksek kâr marjlı ihracat fazlası paketli stok havlular.',
  },
  {
    num: '07',
    href: '/denizli-ev-tekstili-masa-ortusu.html',
    eyebrow: 'EV TEKSTİLİ & MASA ÖRTÜSÜ',
    title: 'Ev Tekstili, Çeyizlik Setler & Masa Örtüsü',
    desc: 'Çeyiz mağazaları ve işletmeler için kutulu/poşetli ev tekstili grupları, kapitoneli yastık alezi ve dokuma masa örtüleri.',
  },
];

const SECTOR_GUIDE_HUBS: HubDirectoryItem[] = [
  {
    num: '01',
    href: '/denizli-ev-havlusu-toptan.html',
    eyebrow: 'EV & ÇEYİZ HAVLUSU',
    title: 'Denizli Ev Havlusu Toptan & Çeyizlik Seriler',
    desc: 'Günlük ve çeyizlik %100 pamuk bukle/kadife ev havlusu modellerinde 1., 2. ve 3. kalite renkli & jakarlı seçenekler.',
  },
  {
    num: '02',
    href: '/denizli-tekstil-toptancilari.html',
    eyebrow: 'DENİZLİ TOPTAN MERKEZİ',
    title: 'Denizli Tekstil Toptancıları & Akçeşme Depo',
    desc: 'Merkezefendi Akçeşme’den aracısız fabrika çıkış havlu, bornoz, nevresim ve 81 ile ambar tedarik rehberi.',
  },
  {
    num: '03',
    href: '/denizli-cocuk-bornozu-toptan.html',
    eyebrow: 'ÇOCUK BORNOZU (2–14 YAŞ)',
    title: 'Denizli Toptan Çocuk Bornozu (Kapüşonlu & Şal)',
    desc: '2–14 yaş arası yumuşak %100 pamuk bukle çocuk bornozlarında yaş-beden ölçü tablosu ve toptan paket fiyatları.',
  },
  {
    num: '04',
    href: '/denizli-sivi-gecirmez-alez-toptan.html',
    eyebrow: 'YATAK KORUYUCU ALEZ',
    title: 'Sıvı Geçirmez Yatak Alezi Toptan (90x200–180x200)',
    desc: 'Otel, yurt, hastane ve ev tekstili mağazaları için PU membranlı havlu, kapitoneli ve tam kenarlı fitted alez çeşitleri.',
  },
  {
    num: '05',
    href: '/denizli-hamam-spa-plaj-havlusu.html',
    eyebrow: 'HAMAM • SPA • PLAJ',
    title: 'Hamam, Spa & 90x150 Battal Plaj Havlusu',
    desc: 'Termal tesis, hamam, masaj salonu ve plaj işletmeleri için 550–750 GSM yüksek gramajlı battal boy pamuk havlular.',
  },
  {
    num: '06',
    href: '/denizli-toptan-havlu-fiyatlari-2026.html',
    eyebrow: '2026 GÜNCEL FİYAT REHBERİ',
    title: '2026 Denizli Toptan Havlu & Bornoz Fiyatları',
    desc: '1., 2., 3. kalite ve kiloluk havlularda GSM, iplik (20/2–16/1) ve adet bazlı maliyet hesaplama rehberi.',
  },
  {
    num: '07',
    href: '/kuafor-berber-spor-salonu-havlusu.html',
    eyebrow: 'KUAFÖR • BERBER • FİTNESS',
    title: 'Kuaför, Berber & Spor Salonu Havlusu Toptan',
    desc: 'Sık yıkamaya dayanıklı 30x50, 50x90 ve 50x100 boya/ter emici kuaför, berber ve spor salonu havluları.',
  },
];

const EXTRA_SPECIALTY_LINKS: { href: string; label: string }[] = [
  { href: '/50x90-70x140-havlu-gsm-rehberi.html', label: '50x90 & 70x140 Havlu GSM Rehberi' },
  { href: '/denizli-ceyiz-toptancilari.html', label: 'Denizli Çeyiz Toptancıları' },
  { href: '/denizlide-ucuz-havlu-bornoz-nereden-alinir.html', label: 'Denizli’de Uygun Havlu & Bornoz Rehberi' },
  { href: '/antalya-mugla-izmir-otel-tekstili.html', label: 'Antalya, Muğla & İzmir Otel Tekstili' },
];

const Services: React.FC<ServicesProps> = ({ lang, onSelectProductForContact }) => {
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
      id="urunler"
      className="py-16 sm:py-24 bg-[#F6F3EC] bg-linen-weave border-t border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Single-Row Side-by-Side Category Filter */}
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#9A743E]">
              {CATALOG_TAG[lang]}
            </p>
          </div>

          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 sm:gap-6">
            <h2 className="font-luxury text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight leading-tight max-w-2xl">
              {CATALOG_TITLE[lang]}
            </h2>

            {/* All 5 Category Filter Buttons Strictly Side-by-Side (Yan Yana) on a Single Line */}
            <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-1.5 no-scrollbar flex-nowrap shrink-0 -mx-4 px-4 sm:mx-0 sm:px-0">
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCategory(tab.key)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-all whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-zinc-950 text-[#E5C99B] border-[#C5A47E] shadow-md'
                        : 'bg-white text-zinc-700 border-zinc-300 hover:border-[#C5A47E] hover:text-zinc-950'
                    }`}
                  >
                    {tab.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGroups.map((product) => {
            const currentIdx = selectedSubIdx[product.id] ?? 0;
            const gallery =
              product.images && product.images.length > 0 ? product.images : [product.image];
            const activeImgIdx = cardImageIdx[product.id] ?? 0;
            const currentImgSrc = gallery[activeImgIdx] || product.image;
            const isExpandedStockCard = product.categoryKey === 'stok' && product.id !== 'stok-kiloluk-havlular';

            return (
              <div
                key={product.id}
                className="group bg-white rounded-xl border border-zinc-200/90 hover:border-[#C5A47E] overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_65px_-15px_rgba(154,116,62,0.24)]"
              >
                <div>
                  {/* Real Product Photo (16:10) with Multi-Image Support for Stock Towels */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 border-b border-zinc-200">
                    {product.id === 'stok-kiloluk-havlular' && gallery.length === 3 ? (
                      <div className="w-full h-full grid grid-cols-3 gap-1 bg-zinc-950">
                        {gallery.map((imgUrl, gIdx) => (
                          <div
                            key={imgUrl}
                            onClick={() => openLightbox(product, gIdx)}
                            className="relative w-full h-full overflow-hidden cursor-pointer group/tile"
                          >
                            <img
                              src={imgUrl}
                              alt={`${product.title[lang]} - ${gIdx + 1}`}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover object-center group-hover/tile:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute top-2 left-2 bg-zinc-950/80 text-[#E5C99B] text-[10px] font-bold px-1.5 py-0.5 rounded border border-white/15">
                              {gIdx + 1}/3
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : isExpandedStockCard ? (
                      <div
                        onClick={() => openLightbox(product, activeImgIdx)}
                        className="relative w-full h-full cursor-pointer flex items-center justify-center overflow-hidden"
                      >
                        {/* Ambient Blurred Backdrop + Uncropped Full Package Foreground */}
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
                      <div
                        onClick={() => openLightbox(product, activeImgIdx)}
                        className="w-full h-full cursor-pointer"
                      >
                        <img
                          src={currentImgSrc}
                          alt={product.title[lang]}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-transparent opacity-85 group-hover:opacity-65 transition-opacity" />

                    {gallery.length > 1 && product.id !== 'stok-kiloluk-havlular' && (
                      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-zinc-950/80 backdrop-blur-sm p-1 rounded-lg border border-white/15">
                        {gallery.map((thumb, tIdx) => (
                          <button
                            key={thumb}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCardImageIdx((prev) => ({ ...prev, [product.id]: tIdx }));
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
                      </div>
                    )}

                    <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between text-white">
                      <span className="text-xs font-bold tracking-widest uppercase text-[#E5C99B]">
                        {product.num} • {product.categoryName[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={() => openLightbox(product, activeImgIdx)}
                        className="pointer-events-auto inline-flex items-center gap-1 text-[11px] font-medium bg-zinc-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-white/15 hover:border-[#D4AF7A]"
                      >
                        <ZoomIn className="w-3.5 h-3.5 text-[#D4AF7A]" />
                        <span>{gallery.length > 1 ? ZOOM_MULTI[lang] : ZOOM_SINGLE[lang]}</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A743E]">
                        {CARD_BADGE[lang]}
                      </span>
                    </div>

                    <h3 className="font-luxury text-xl font-bold text-zinc-900 mb-2.5 leading-snug">
                      {product.title[lang]}
                    </h3>
                    <p className="text-zinc-600 text-sm leading-relaxed mb-5">
                      {product.desc[lang]}
                    </p>

                    {/* Vertically Stacked (Alt Alta) Sub-Groups & Dimensions List */}
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-2">
                        {OPTIONS_HEADER[lang]}
                      </span>
                      <div className="flex flex-col gap-2">
                        {product.subItems.map((sub, idx) => {
                          const isSelected = currentIdx === idx;
                          return (
                            <button
                              key={sub.label.tr}
                              type="button"
                              onClick={() =>
                                setSelectedSubIdx((prev) => ({
                                  ...prev,
                                  [product.id]: idx,
                                }))
                              }
                              className={`w-full px-3.5 py-2.5 rounded-lg border text-left transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2 ${
                                isSelected
                                  ? 'bg-zinc-950 text-white border-zinc-950 shadow-sm'
                                  : 'bg-[#FAF8F5] text-zinc-800 border-zinc-200 hover:border-[#C5A47E]'
                              }`}
                            >
                              <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                                <CheckCircle2
                                  className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${
                                    isSelected ? 'text-[#D4AF7A]' : 'text-zinc-400'
                                  }`}
                                />
                                <span className="text-xs sm:text-[13px] font-semibold leading-snug">
                                  {sub.label[lang]}
                                </span>
                              </div>
                              <span
                                className={`text-[11px] shrink-0 font-medium pl-6 sm:pl-0 ${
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

                {/* Card Footer: Direct Redirect to "Bize Ulaşın" (#iletisim) + Dedicated Technical Guide Link */}
                <div className="px-6 pb-6 pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleRequestProduct(product)}
                    className="luxury-shimmer w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-lg bg-gold-metallic text-zinc-950 text-xs sm:text-sm font-bold transition-all shadow-[0_8px_20px_rgba(212,175,122,0.25)] hover:scale-[1.01]"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>{CARD_CTA[lang]}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  {PRODUCT_GUIDE_URLS[product.id] && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                      <a
                        href={PRODUCT_GUIDE_URLS[product.id].href}
                        className="font-semibold text-zinc-700 hover:text-[#9A743E] transition-colors inline-flex items-center gap-1 underline decoration-zinc-300 hover:decoration-[#9A743E] underline-offset-4"
                      >
                        <span>{PRODUCT_GUIDE_URLS[product.id].label}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                      {PRODUCT_GUIDE_URLS[product.id].extraHref && (
                        <a
                          href={PRODUCT_GUIDE_URLS[product.id].extraHref}
                          className="font-semibold text-[#9A743E] hover:text-zinc-950 transition-colors inline-flex items-center gap-1 underline decoration-[#C5A47E]/60 underline-offset-4"
                        >
                          <span>{PRODUCT_GUIDE_URLS[product.id].extraLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Architectural 2-Part Denizli Wholesale & Retail Supply Directory */}
        <div className="mt-16 pt-12 border-t border-zinc-300/90">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A743E]">
                  DENİZLİ MERKEZEFENDİ AKÇEŞME • TOPTAN &amp; PERAKENDE TEDARİK REHBERİ
                </p>
              </div>
              <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                Denizli 1. 2. 3. Kalite Ürün Grupları &amp; Sektörel Fiyat Rehberleri
              </h3>
            </div>
            <a
              href="#iletisim"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#9A743E] hover:text-zinc-950 transition-colors underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Tüm Gruplar İçin Toptan Teklif Alın</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          {/* Part 1: Ana Ürün Grupları (01 - 07) */}
          <div className="mb-10">
            <div className="flex items-center justify-between gap-4 pb-3 mb-5 border-b border-zinc-300/80">
              <div className="flex items-center gap-3">
                <span className="font-luxury text-sm font-bold text-[#9A743E]">I.</span>
                <h4 className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-zinc-900">
                  Ana Ürün Grupları
                </h4>
              </div>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-zinc-500">
                01 — 07 Teknik Katalog
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CORE_PRODUCT_HUBS.map((hub) => (
                <a
                  key={hub.href}
                  href={hub.href}
                  className="bg-white border border-zinc-200 hover:border-[#C5A47E] rounded-lg p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-14px_rgba(154,116,62,0.22)] group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold tracking-[0.16em] text-[#9A743E]">
                        {hub.num} • {hub.eyebrow}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#9A743E] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                    <h5 className="font-bold text-zinc-900 text-sm sm:text-[15px] mb-1.5 group-hover:text-[#9A743E] transition-colors leading-snug">
                      {hub.title}
                    </h5>
                    <p className="text-xs text-zinc-600 leading-relaxed">{hub.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Part 2: Özel Sektör & Fiyat Rehberleri (01 - 07) */}
          <div className="rounded-xl bg-[#09090B] text-white border border-[#C5A47E]/35 p-6 sm:p-8 shadow-[0_24px_55px_-18px_rgba(0,0,0,0.28)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="font-luxury text-sm font-bold text-[#D4AF7A]">II.</span>
                <h4 className="font-display text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-white">
                  Özel Sektör &amp; Fiyat Rehberleri
                </h4>
              </div>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#E5C99B]">
                01 — 07 İhtisas &amp; 2026 Fiyat Kılavuzları
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SECTOR_GUIDE_HUBS.map((hub) => (
                <a
                  key={hub.href}
                  href={hub.href}
                  className="bg-zinc-900/80 border border-white/10 hover:border-[#C5A47E]/75 hover:bg-zinc-900 rounded-lg p-5 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold tracking-[0.16em] text-[#D4AF7A]">
                        {hub.num} • {hub.eyebrow}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#E5C99B] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                    <h5 className="font-bold text-white text-sm sm:text-[15px] mb-1.5 group-hover:text-[#E5C99B] transition-colors leading-snug">
                      {hub.title}
                    </h5>
                    <p className="text-xs text-zinc-400 leading-relaxed">{hub.desc}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Compact Hairline Strip for Additional Regional & GSM Guides */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4AF7A] shrink-0">
                Ek Teknik &amp; Bölge Rehberleri:
              </span>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {EXTRA_SPECIALTY_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 hover:text-[#E5C99B] transition-colors underline decoration-white/20 hover:decoration-[#D4AF7A] underline-offset-4"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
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
          className="fixed inset-0 z-50 bg-[#09090B]/88 backdrop-blur-md flex items-center justify-center p-4"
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
                    <div className="bg-zinc-900 px-6 py-3 flex items-center justify-center gap-3 border-t border-white/10">
                      {modalImages.map((mSrc, mIdx) => (
                        <button
                          key={mSrc}
                          type="button"
                          onClick={() => setPreviewImgIdx(mIdx)}
                          className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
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
