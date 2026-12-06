import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Language, LocalizedText } from '../data/productsData';

interface AboutWorkshopProps {
  lang: Language;
}

const SECTION_BADGE: LocalizedText = {
  tr: 'ASLANCAN TEKSTİL DENİZLİ • 1. 2. 3. KALİTE ÜRETİM & TOPTAN MERKEZİ',
  en: 'ASLANCAN TEXTILE DENIZLI • 1ST, 2ND, 3RD QUALITY SUPPLY CENTER',
  de: 'ASLANCAN TEXTIL DENIZLI • 1., 2. & 3. QUALITÄT GROSSHANDELSZENTRUM',
  bg: 'АСЛАНДЖАН ТЕКСТИЛ ДЕНИЗЛИ • ЦЕНТЪР ЗА 1-ВО, 2-РО И 3-ТО КАЧЕСТВО',
};

const SECTION_HEADING: LocalizedText = {
  tr: 'Havlu, Bornoz, Nevresim Takımı, Paspas ve Sıvı Geçirmez Alezde 1. 2. 3. Kalite Doğrudan Tedarik',
  en: 'Direct Denizli Supply of 1st, 2nd & 3rd Quality Towels, Bathrobes, Bedding, Mats & Protectors',
  de: 'Direktlieferung aus Denizli: Handtücher, Bademäntel, Bettwäsche, Matten & Schoner in 1., 2. & 3. Qualität',
  bg: 'Директна доставка от Денизли: Кърпи, халати, спално бельо, постелки и протектори в 1, 2 и 3 качество',
};

const IMAGE_BADGE_TITLE: LocalizedText = {
  tr: 'HAVLU • BORNOZ • NEVRESİM • PASPAS • SIVI GEÇİRMEZ ALEZ',
  en: 'TOWELS • BATHROBES • BEDDING • BATH MATS • WATERPROOF PROTECTORS',
  de: 'HANDTÜCHER • BADEMÄNTEL • BETTWÄSCHE • BADEMATTEN • SCHONER',
  bg: 'КЪРПИ • ХАЛАТИ • СПАЛНО БЕЛЬО • ПОСТЕЛКИ • ПРОТЕКТОРИ',
};

const IMAGE_BADGE_SUB: LocalizedText = {
  tr: '1. Kalite, 2. Kalite ve 3. Kalite Toptan & Perakende Satış Merkezi',
  en: '1st, 2nd & 3rd Quality Wholesale and Retail Supply Center',
  de: 'Groß- und Einzelhandelszentrum für 1., 2. & 3. Qualität',
  bg: 'Център за търговия на едро и дребно с 1-во, 2-ро и 3-то качество',
};

const MINI_GROUPS: { title: LocalizedText; sub: LocalizedText }[] = [
  {
    title: {
      tr: 'Havlu & Otel Havlusu',
      en: 'Towels & Hotel Towels',
      de: 'Handtücher & Gewerbe',
      bg: 'Хавлиени и хотелски кърпи',
    },
    sub: {
      tr: '1. 2. 3. Kalite (50x90, 70x140, 90x150)',
      en: '1st, 2nd, 3rd Grade (50x90, 70x140, 90x150)',
      de: '1. 2. 3. Wahl (50x90, 70x140, 90x150)',
      bg: '1, 2, 3 качество (50x90, 70x140, 90x150)',
    },
  },
  {
    title: {
      tr: 'Bornoz Grubu',
      en: 'Bathrobe Group',
      de: 'Bademäntel',
      bg: 'Група халати',
    },
    sub: {
      tr: 'Yetişkin (S-XXL) & Çocuk 1. 2. 3. Kalite',
      en: 'Adult (S-XXL) & Kids 1st-3rd Grade',
      de: 'Erwachsene (S-XXL) & Kinder 1.-3. Wahl',
      bg: 'За възрастни и деца 1-3 качество',
    },
  },
  {
    title: {
      tr: 'Nevresim & Çarşaf',
      en: 'Bedding & Sheets',
      de: 'Bettwäsche & Laken',
      bg: 'Спално бельо и чаршафи',
    },
    sub: {
      tr: 'Çizgili Saten & Pamuk Ranforce',
      en: 'Striped Sateen & Cotton Ranforce',
      de: 'Streifensatin & Baumwoll-Ranforce',
      bg: 'Раиран сатен и памучен ранфорс',
    },
  },
  {
    title: {
      tr: 'Paspas, Alez & Stok',
      en: 'Mats, Protectors & Stock',
      de: 'Matten, Schoner & Kiloware',
      bg: 'Постелки, протектори и стока на кг',
    },
    sub: {
      tr: 'Banyo Paspası, Sıvı Geçirmez Alez, Kiloluk Havlu',
      en: 'Bath Mats, Waterproof Protectors, Per-Kg Towels',
      de: 'Badematten, Matratzenschoner, Kg-Handtücher',
      bg: 'Постелки, непромокаем протектор, кърпи на кг',
    },
  },
];

const STATS_RIBBON: { value: LocalizedText; label: LocalizedText }[] = [
  {
    value: { tr: '1. 2. 3. Kalite', en: '1st–3rd Grade', de: '1.–3. Qualität', bg: '1–3 Качество' },
    label: {
      tr: 'Her Bütçeye ve İşletmeye Uygun Havlu & Bornoz Seçeneği',
      en: 'Towel & Bathrobe Grades Tailored for Every Business Budget',
      de: 'Handtuch- & Bademantel-Qualitätsstufen für jedes Budget',
      bg: 'Класове кърпи и халати за всеки бизнес и бюджет',
    },
  },
  {
    value: { tr: '81 İl', en: '81 Provinces', de: '81 Provinzen', bg: '81 Области' },
    label: {
      tr: 'Büyük & Küçük Tüm İşletmelere Ambar ve Kargo Gönderimi',
      en: 'Nationwide Freight & Cargo Shipping to Large & Small Businesses',
      de: 'Landesweiter Speditions- & Paketversand für alle Betriebe',
      bg: 'Спедиция и карго доставка до големи и малки фирми',
    },
  },
  {
    value: { tr: '%100 Pamuk', en: '100% Cotton', de: '100 % Baumwolle', bg: '100% Памук' },
    label: {
      tr: 'Yüksek Su Emici Denizli Dokuması Havlu, Bornoz, Paspas & Nevresim',
      en: 'High-Absorbency Denizli Woven Towels, Bathrobes, Mats & Bedding',
      de: 'Saugstarke Denizli-Handtücher, Bademäntel, Badematten & Bettwäsche',
      bg: 'Високопопиващи кърпи, халати, постелки и спално бельо от Денизли',
    },
  },
  {
    value: { tr: '08:30–18:00', en: '08:30–18:00', de: '08:30–18:00', bg: '08:30–18:00' },
    label: {
      tr: 'Toptan & Perakende Hızlı Fiyat Teklifi ve Aynı Gün Sevkiyat',
      en: 'Fast Wholesale & Retail Quotes and Same-Day Dispatch',
      de: 'Schnelles Groß- & Einzelhandelsangebot & Täglicher Versand',
      bg: 'Бърза оферта на едро и дребно и експедиция в същия ден',
    },
  },
];

const IMAGE_GRADE_LABEL: LocalizedText = {
  tr: '1. 2. 3. Kalite',
  en: '1st–3rd Grade',
  de: '1.–3. Qualität',
  bg: '1–3 Качество',
};

const QUALITY_GUIDE_EYEBROW: LocalizedText = {
  tr: 'KALİTE SINIFLANDIRMA REHBERİ • HER BÜTÇEYE DOĞRU ÜRÜN',
  en: 'QUALITY GRADE GUIDE • RIGHT SPECIFICATION FOR EVERY BUDGET',
  de: 'QUALITÄTSSTUFEN-LEITFADEN • PASSEND FÜR JEDES BUDGET',
  bg: 'РЪКОВОДСТВО ЗА КАЧЕСТВО • ТОЧНИЯТ ИЗБОР ЗА ВСЕКИ БЮДЖЕТ',
};

const QUALITY_GUIDE_TITLE: LocalizedText = {
  tr: '1. Kalite, 2. Kalite ve 3. Kalite Arasındaki Farklar',
  en: 'Differences Between 1st, 2nd & 3rd Quality Grades',
  de: 'Unterschiede zwischen 1., 2. und 3. Qualität',
  bg: 'Разлики между 1-во, 2-ро и 3-то качество',
};

const QUALITY_GUIDE_CTA: LocalizedText = {
  tr: 'Güncel 1. 2. 3. Kalite Fiyat Listesi İsteyin',
  en: 'Request 1st–3rd Grade Price List',
  de: 'Aktuelle Preisliste (1.–3. Wahl) anfordern',
  bg: 'Поискайте ценова листа за 1, 2 и 3 качество',
};

const QUALITY_GRADES: {
  key: string;
  variant: 'dark' | 'white' | 'stone';
  code: LocalizedText;
  tag: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
  spec1Label: LocalizedText;
  spec1Value: LocalizedText;
  spec2Label: LocalizedText;
  spec2Value: LocalizedText;
}[] = [
  {
    key: 'grade-1',
    variant: 'dark',
    code: {
      tr: '01 • 1. KALİTE (A SINIFI)',
      en: '01 • 1ST QUALITY (GRADE A)',
      de: '01 • 1. QUALITÄT (A-WARE)',
      bg: '01 • 1-ВО КАЧЕСТВО (КЛАС А)',
    },
    tag: {
      tr: 'Vitrin & Otel',
      en: 'Retail & Hotel',
      de: 'Fachhandel & Hotel',
      bg: 'Витрина и Хотел',
    },
    title: {
      tr: 'Kusursuz Dokuma & Tam Gramaj',
      en: 'Flawless Weaving & Full GSM Weight',
      de: 'Makelloses Gewebe & Volle Grammatur',
      bg: 'Безупречно тъкане и пълен грамаж',
    },
    desc: {
      tr: 'Mağaza vitrinleri, çeyiz paketleri, butik ve 4–5 yıldızlı oteller ile yüksek standartlı kurumsal işletmeler için sıfır hata, tam gramaj ve çift dikişli üretim.',
      en: 'Zero-defect, full-GSM, double-stitched production tailored for retail displays, bridal packages, boutique & 4–5 star hotels, and premium corporate facilities.',
      de: 'Fehlerfreie, doppelt vernähte Produktion mit voller Grammatur für Fachhandelsvitrinen, Aussteuerpakete, Boutique- sowie 4–5-Sterne-Hotels.',
      bg: 'Безупречно производство с двоен шев и пълен грамаж за магазини, комплекти за чеиз, бутикови и 4–5 звездни хотели.',
    },
    spec1Label: {
      tr: 'İplik & Dokuma:',
      en: 'Yarn & Weave:',
      de: 'Garn & Gewebe:',
      bg: 'Прежда и тъкан:',
    },
    spec1Value: {
      tr: '%100 Pamuk 20/2 & 16/1 Ring',
      en: '100% Cotton 20/2 & 16/1 Ring',
      de: '100 % Baumwolle 20/2 & 16/1 Ring',
      bg: '100% Памук 20/2 и 16/1 Ринг',
    },
    spec2Label: {
      tr: 'Önerilen Kullanım:',
      en: 'Ideal For:',
      de: 'Empfohlen für:',
      bg: 'Препоръчано за:',
    },
    spec2Value: {
      tr: 'Mağaza, Çeyiz, Otel, Spa',
      en: 'Retail, Bridal, Hotel, Spa',
      de: 'Fachhandel, Aussteuer, Hotel, Spa',
      bg: 'Магазин, Чеиз, Хотел, СПА',
    },
  },
  {
    key: 'grade-2',
    variant: 'white',
    code: {
      tr: '02 • 2. KALİTE (EKONOMİK)',
      en: '02 • 2ND QUALITY (VALUE)',
      de: '02 • 2. QUALITÄT (PREISWERT)',
      bg: '02 • 2-РО КАЧЕСТВО (ИКОНОМИЧНО)',
    },
    tag: {
      tr: 'Yüksek Kâr Marjı',
      en: 'High Margin',
      de: 'Hohe Marge',
      bg: 'Висок марж',
    },
    title: {
      tr: 'Yüksek Emicilik & Uygun Maliyet',
      en: 'High Absorbency & Competitive Cost',
      de: 'Hohe Saugkraft & Günstiger Einkauf',
      bg: 'Висока попиваемост и изгодна цена',
    },
    desc: {
      tr: 'Üretimde milimetrik bordür veya ton farkıyla ayrılmış, su emiciliği ve pamuk yumuşaklığı 1. kaliteyle aynı olan en hızlı satılan fiyat/performans grubu.',
      en: 'Separated solely for minor millimeter border or shade variations, delivering the exact same cotton softness and absorbency as 1st grade at strong wholesale margins.',
      de: 'Nur wegen minimaler Bordüren- oder Nuancenabweichungen aussortiert — identische Saugkraft und Weichheit wie 1. Wahl bei bestem Preis-Leistungs-Verhältnis.',
      bg: 'Отделени само заради минимална разлика в бордюра или нюанса, със същата мекота и попиваемост като 1-во качество на по-добра цена.',
    },
    spec1Label: {
      tr: 'İplik & Dokuma:',
      en: 'Yarn & Weave:',
      de: 'Garn & Gewebe:',
      bg: 'Прежда и тъкан:',
    },
    spec1Value: {
      tr: '%100 Pamuk Bukle & Kadife',
      en: '100% Cotton Terry & Velour',
      de: '100 % Baumwolle Frottee & Velours',
      bg: '100% Памук Хавлия и Кадифе',
    },
    spec2Label: {
      tr: 'Önerilen Kullanım:',
      en: 'Ideal For:',
      de: 'Empfohlen für:',
      bg: 'Препоръчано за:',
    },
    spec2Value: {
      tr: 'Toptancı, Mağaza, Yurt, Apart',
      en: 'Wholesalers, Stores, Dorms, Aparts',
      de: 'Großhandel, Shops, Wohnheime',
      bg: 'Търговци на едро, Общежития',
    },
  },
  {
    key: 'grade-3',
    variant: 'stone',
    code: {
      tr: '03 • 3. KALİTE & KİLOLUK',
      en: '03 • 3RD QUALITY & PER-KG',
      de: '03 • 3. QUALITÄT & KILOWARE',
      bg: '03 • 3-ТО КАЧЕСТВО И НА КГ',
    },
    tag: {
      tr: 'İhracat Fazlası',
      en: 'Export Surplus',
      de: 'Exportüberschuss',
      bg: 'Износен излишък',
    },
    title: {
      tr: 'Tartı Bazlı Stok & Kampanya Serisi',
      en: 'Weight-Based Stock & Campaign Series',
      de: 'Kiloware & Aktionsposten ab Lager',
      bg: 'Стока на килограм и промо серии',
    },
    desc: {
      tr: 'Yüksek sirkülasyonlu kampanya reyonları, pazar tezgâhları, şantiyeler ve toplu ekonomik alım yapan işletmeler için kilogram veya paket bazlı en avantajlı parti mallar.',
      en: 'Most economical per-kilo or sorted-pack export surplus lots built for high-turnover promotional racks, open markets, work sites, and bulk budget buyers.',
      de: 'Besonders wirtschaftliche Kiloware und sortierte Pakete für Aktionsflächen, Wochenmärkte, Baustellen und kostensensible Großabnehmer.',
      bg: 'Най-изгодни партиди на килограм или в пакети за промо щандове, пазари, строителни обекти и икономични корпоративни поръчки.',
    },
    spec1Label: {
      tr: 'Satış Biçimi:',
      en: 'Sales Format:',
      de: 'Verkaufsart:',
      bg: 'Начин на продажба:',
    },
    spec1Value: {
      tr: 'KG Bazlı / Tasnifli Paket',
      en: 'Per-Kg / Sorted Pack',
      de: 'Pro Kg / Sortiertes Paket',
      bg: 'На кг / Сортиран пакет',
    },
    spec2Label: {
      tr: 'Önerilen Kullanım:',
      en: 'Ideal For:',
      de: 'Empfohlen für:',
      bg: 'Препоръчано за:',
    },
    spec2Value: {
      tr: 'Pazar, Kampanya, Şantiye',
      en: 'Markets, Campaigns, Work Sites',
      de: 'Märkte, Aktionen, Großverbrauch',
      bg: 'Пазар, Промоции, Обекти',
    },
  },
];

const SHIPPING_PROCESS_EYEBROW: LocalizedText = {
  tr: 'SİPARİŞ & LOJİSTİK AKIŞI • DENİZLİ MERKEZ DEPO',
  en: 'ORDER & LOGISTICS WORKFLOW • DENIZLI CENTRAL WAREHOUSE',
  de: 'BESTELL- & VERSANDABLAUF • ZENTRALLAGER DENIZLI',
  bg: 'ПРОЦЕС НА ПОРЪЧКА И ДОСТАВКА • ЦЕНТРАЛЕН СКЛАД ДЕНИЗЛИ',
};

const SHIPPING_PROCESS_TITLE: LocalizedText = {
  tr: 'Toptan Sipariş & 81 İle Sevkiyat Süreci',
  en: 'Wholesale Ordering & 81-Province Dispatch Process',
  de: 'Großhandelsbestellung & Versand in alle 81 Provinzen',
  bg: 'Процес на поръчка на едро и доставка в 81 области',
};

const SHIPPING_PROCESS_CTA: LocalizedText = {
  tr: 'Sipariş & Teklif Oluşturun',
  en: 'Start Your Order & Quote',
  de: 'Angebot & Bestellung starten',
  bg: 'Направете запитване за поръчка',
};

const SHIPPING_STEPS: {
  num: string;
  title: LocalizedText;
  desc: LocalizedText;
  meta: LocalizedText;
}[] = [
  {
    num: '01',
    title: {
      tr: 'Ürün & Kalite Seçimi',
      en: 'Product & Grade Selection',
      de: 'Produkt- & Qualitätsauswahl',
      bg: 'Избор на продукт и качество',
    },
    desc: {
      tr: 'Havlu ebatlarını (50x90, 70x140, 90x150), bornoz bedenlerini, nevresim/alez ölçülerini ve 1., 2. veya 3. kalite sınıfını belirleyin.',
      en: 'Choose your towel dimensions (50x90, 70x140, 90x150), bathrobe sizes, bedding/protector measurements, and 1st, 2nd, or 3rd quality grade.',
      de: 'Wählen Sie Handtuchformate (50x90, 70x140, 90x150), Bademantelgrößen, Bettwäsche-/Schonermaße sowie 1., 2. oder 3. Qualität.',
      bg: 'Изберете размерите на кърпите (50x90, 70x140, 90x150), халатите, спалното бельо и протекторите, както и 1-во, 2-ро или 3-то качество.',
    },
    meta: {
      tr: 'Toptan & Adetli Esneklik',
      en: 'Wholesale & Retail Pieces',
      de: 'Groß- & Einzelmengen',
      bg: 'На едро и по бройка',
    },
  },
  {
    num: '02',
    title: {
      tr: 'Aynı Gün Depo Fiyat Listesi',
      en: 'Same-Day Warehouse Quote',
      de: 'Tagesaktuelle Lager-Preisliste',
      bg: 'Складова ценова оферта в същия ден',
    },
    desc: {
      tr: '0535 823 58 85 WhatsApp hattımızdan veya formdan adet ve kilo bazlı güncel Denizli çıkış fiyat teklifinizi hızlıca alın.',
      en: 'Receive your up-to-date Denizli warehouse pricing per piece or per kilo within minutes via 0535 823 58 85 WhatsApp or our quote form.',
      de: 'Erhalten Sie per WhatsApp (0535 823 58 85) oder Anfrageformular innerhalb kurzer Zeit Ihr tagesaktuelles Stück- oder Kilopreis-Angebot.',
      bg: 'Получете актуална складова оферта на брой или на килограм директно по WhatsApp (0535 823 58 85) или чрез формата.',
    },
    meta: {
      tr: '0535 823 58 85 • Doğrudan Hat',
      en: '0535 823 58 85 • Direct Line',
      de: '0535 823 58 85 • Direktkontakt',
      bg: '0535 823 58 85 • Директна линия',
    },
  },
  {
    num: '03',
    title: {
      tr: 'Çuval / Koli Hazırlık',
      en: 'Bale & Carton Preparation',
      de: 'Ballen- & Kartonverpackung',
      bg: 'Опаковане в чували и кашони',
    },
    desc: {
      tr: 'Siparişiniz Akçeşme merkez depomuzda kalite ve adet kontrolünden geçirilerek nem korumalı şeffaf ambalaj, koli veya çuval ile hazırlanır.',
      en: 'Every order is count-checked and quality-verified at our Akcesme warehouse, then sealed in moisture-protected cartons or wholesale bales.',
      de: 'Ihre Bestellung wird im Zentrallager Akcesme geprüft, gezählt und feuchtigkeitsgeschützt in Kartons oder Großhandelsballen verpackt.',
      bg: 'Поръчката Ви преминава контрол на качеството и бройката в склада ни в Акчешме и се опакова надеждно в кашони или чували.',
    },
    meta: {
      tr: 'Merkezefendi / Akçeşme Depo',
      en: 'Merkezefendi / Akcesme Depot',
      de: 'Zentrallager Akcesme Denizli',
      bg: 'Склад Акчешме, Денизли',
    },
  },
  {
    num: '04',
    title: {
      tr: '81 İle Ambar & Kargo Teslimatı',
      en: '81-Province Freight & Cargo',
      de: 'Speditions- & Paketlieferung',
      bg: 'Спедиция и карго в 81 области',
    },
    desc: {
      tr: 'Anlaşmalı Denizli nakliye ambarları ve kargo firmalarıyla İstanbul’dan Antalya’ya Türkiye’nin 81 iline aynı gün sevkiyat çıkışı yapılır.',
      en: 'Dispatched the same day via partnered Denizli freight terminals and cargo lines to all 81 provinces — from Istanbul to Antalya and Ankara.',
      de: 'Versand am selben Tag über Denizli-Partner-Speditionen und Paketdienste in alle 81 Provinzen — schnell, sicher und wirtschaftlich.',
      bg: 'Експедиция в същия ден чрез партньорски спедиции и карго фирми от Денизли до всички 81 области.',
    },
    meta: {
      tr: 'Aynı Gün Ambar Çıkışı',
      en: 'Same-Day Terminal Dispatch',
      de: 'Versand am selben Tag',
      bg: 'Изпращане в същия ден',
    },
  },
];

const PILLARS: { num: string; title: LocalizedText; desc: LocalizedText }[] = [
  {
    num: '01',
    title: {
      tr: '1. Kalite, 2. Kalite ve 3. Kalite Ürün Çeşitliliği',
      en: '1st, 2nd, and 3rd Quality Product Grades',
      de: '1., 2. und 3. Qualität im Sortiment',
      bg: 'Продукти в 1-во, 2-ро и 3-то качество',
    },
    desc: {
      tr: 'İster lüks vitrin ve tesisler için 1. sınıf kusursuz dokuma, ister uygun maliyet arayan işletme ve toptancılar için 2. kalite, 3. kalite ve kiloluk ihracat fazlası havlu & bornoz grupları sunuyoruz.',
      en: 'We stock flawless 1st-class weaving as well as cost-effective 2nd quality, 3rd quality, and per-kilo export-surplus towels and bathrobes for high-volume buyers.',
      de: 'Wir führen sowohl erstklassige 1. Wahl als auch preiswerte 2. und 3. Qualität sowie Exportüberschuss-Kiloware bei Handtüchern und Bademänteln.',
      bg: 'Предлагаме както първокласно 1-во качество, така и икономични 2-ро и 3-то качество и стокови кърпи и халати на килограм.',
    },
  },
  {
    num: '02',
    title: {
      tr: 'Havlu & Bornoz Satan Mağaza ve İşletmelere Tedarik',
      en: 'Supply for Towel & Bathrobe Retailers and Businesses',
      de: 'Belieferung von Handtuch- & Bademantelhändlern und Betrieben',
      bg: 'Доставка за магазини за кърпи и халати и предприятия',
    },
    desc: {
      tr: 'Havlu satan mağazalara, bornoz satan işletmelere, çeyiz/ev tekstili dükkanlarına, kuaför, spor salonu, spa, yurt ve otellere aracı komisyonu olmadan doğrudan Denizli çıkışı satış yapıyoruz.',
      en: 'Direct Denizli factory-gate pricing without middlemen for towel and bathrobe stores, home textile shops, salons, gyms, spas, dormitories, and hotels.',
      de: 'Direkte Herstellerpreise aus Denizli ohne Zwischenhändler für Handtuch- und Bademantelgeschäfte, Heimtextilshops, Salons, Spas, Wohnheime und Hotels.',
      bg: 'Директни цени от Денизли без посредници за магазини за кърпи и халати, салони, фитнеси, СПА центрове, общежития и хотели.',
    },
  },
  {
    num: '03',
    title: {
      tr: 'Nevresim Takımı, Banyo Paspası ve Sıvı Geçirmez Alez',
      en: 'Duvet Cover Sets, Bath Mats & Waterproof Protectors',
      de: 'Bettwäsche-Sets, Badematten & Wasserdichte Matratzenschoner',
      bg: 'Спални комплекти, постелки за баня и непромокаеми протектори',
    },
    desc: {
      tr: 'Havlu ve bornozun yanı sıra çizgili saten ve pamuk ranforce nevresim takımları, lastikli/düz çarşaflar, ayak izli Yunan bordürlü banyo paspasları ve sıvı geçirmez yatak alezlerini tek merkezden sağlıyoruz.',
      en: 'Alongside towels and bathrobes, we supply striped sateen and cotton ranforce duvet sets, fitted/flat sheets, footprint bath mats, and waterproof mattress protectors.',
      de: 'Neben Handtüchern und Bademänteln liefern wir Streifensatin- und Ranforce-Bettwäsche, Spannbettlaken, Fußmotiv-Badematten und wasserdichte Matratzenschoner.',
      bg: 'Освен кърпи и халати, доставяме раирани сатенени и памучни спални комплекти, чаршафи с ластик, постелки за баня и непромокаеми протектори.',
    },
  },
  {
    num: '04',
    title: {
      tr: 'Büyük ve Küçük Tüm İşletmelere 81 İlde Teslimat',
      en: 'Nationwide Delivery for Both Large & Small Businesses',
      de: 'Lieferung in alle 81 Provinzen für große & kleine Betriebe',
      bg: 'Доставка в 81 области за големи и малки клиенти',
    },
    desc: {
      tr: 'İster yüksek tonajlı toptan alım yapan büyük işletmelere, ister butik mağaza ve küçük işletmelere sipariş adedine göre perakende ve toptan esnekliğiyle 81 ile ambar/kargo sevkiyatı yapıyoruz.',
      en: 'Whether you are a high-volume wholesale buyer or a small business ordering in smaller quantities, we ship rapidly across all 81 provinces via freight and cargo.',
      de: 'Ob Großabnehmer oder kleinere Betriebe und Einzelbestellungen — wir versenden schnell und zuverlässig per Spedition und Paketdienst.',
      bg: 'Независимо дали сте голям търговец на едро или малък обект, изпращаме бързо чрез спедиторски и карго фирми.',
    },
  },
];

const AboutWorkshop: React.FC<AboutWorkshopProps> = ({ lang }) => {
  return (
    <section id="kurumsal" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#9A743E]">
                {SECTION_BADGE[lang]}
              </p>
            </div>

            <h2 className="font-luxury text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight leading-[1.16] mb-5 sm:mb-6">
              {SECTION_HEADING[lang]}
            </h2>

            {lang === 'tr' && (
              <>
                <p className="text-zinc-600 text-base leading-relaxed mb-4">
                  <strong className="text-zinc-900 font-semibold">Aslancan Tekstil</strong> (Yusuf Aslancan),
                  Denizli Merkezefendi Akçeşme’deki merkez deposundan Türkiye genelinde{' '}
                  <strong className="text-zinc-900">havlu satan mağazalara, bornoz satan işletmelere, büyük ve küçük ölçekli tüm ticari işletmelere, yurtlara ve otellere</strong>{' '}
                  doğrudan tekstil tedariği sağlamaktadır.
                </p>
                <p className="text-zinc-600 text-base leading-relaxed mb-8">
                  Stoklarımızda her ihtiyaca ve bütçeye uygun{' '}
                  <strong className="text-zinc-900">1. kalite, 2. kalite ve 3. kalite</strong> el/yüz ve banyo
                  havluları (50x90, 70x140, 90x150), otel havluları, yetişkin büyük bornoz ve çocuk bornozları,
                  çizgili saten ve pamuk ranforce nevresim takımları, ayak izli banyo paspasları, sıvı geçirmez
                  yatak koruyucu alezler ve ihracat fazlası kiloluk stok havlular yer almaktadır.
                </p>
              </>
            )}

            {lang === 'en' && (
              <>
                <p className="text-zinc-600 text-base leading-relaxed mb-4">
                  <strong className="text-zinc-900 font-semibold">Aslancan Textile</strong> (Yusuf Aslancan),
                  headquartered in Denizli, supplies{' '}
                  <strong className="text-zinc-900">towel retailers, bathrobe stores, wholesalers, large and small businesses, dormitories, and hotels</strong>{' '}
                  directly from our central warehouse.
                </p>
                <p className="text-zinc-600 text-base leading-relaxed mb-8">
                  Our inventory includes{' '}
                  <strong className="text-zinc-900">1st quality, 2nd quality, and 3rd quality</strong> hand and
                  bath towels (50x90, 70x140, 90x150), hotel towels, adult and kids bathrobes, striped sateen
                  and cotton ranforce duvet cover sets, footprint bath mats, waterproof mattress protectors,
                  and export-surplus per-kilo stock towels.
                </p>
              </>
            )}

            {lang === 'de' && (
              <>
                <p className="text-zinc-600 text-base leading-relaxed mb-4">
                  <strong className="text-zinc-900 font-semibold">Aslancan Textil</strong> (Yusuf Aslancan)
                  in Denizli beliefert{' '}
                  <strong className="text-zinc-900">Handtuch- und Bademantelhändler, Großhändler, große und kleine Betriebe, Wohnheime und Hotels</strong>{' '}
                  direkt ab Zentrallager.
                </p>
                <p className="text-zinc-600 text-base leading-relaxed mb-8">
                  Unser Sortiment umfasst{' '}
                  <strong className="text-zinc-900">1. Qualität, 2. Qualität und 3. Qualität</strong> bei
                  Hand- und Duschtüchern (50x90, 70x140, 90x150), Hotelhandtüchern, Erwachsenen- und
                  Kinderbademänteln, Streifensatin- und Ranforce-Bettwäsche, Badematten, wasserdichten
                  Matratzenschonern sowie Exportüberschuss-Handtüchern pro Kilogramm.
                </p>
              </>
            )}

            {lang === 'bg' && (
              <>
                <p className="text-zinc-600 text-base leading-relaxed mb-4">
                  <strong className="text-zinc-900 font-semibold">Асланджан Текстил</strong> (Юсуф Асланджан)
                  в Денизли снабдява директно{' '}
                  <strong className="text-zinc-900">магазини за кърпи и халати, търговци на едро, големи и малки фирми, общежития и хотели</strong>.
                </p>
                <p className="text-zinc-600 text-base leading-relaxed mb-8">
                  В нашия склад поддържаме наличности от{' '}
                  <strong className="text-zinc-900">1-во, 2-ро и 3-то качество</strong> хавлиени кърпи (50x90,
                  70x140, 90x150), хотелски кърпи, халати за възрастни и деца, раирани сатенени и памучни
                  спални комплекти, постелки за баня, непромокаеми протектори и стокови кърпи на килограм.
                </p>
              </>
            )}

            <div className="border-t border-zinc-200 pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              {MINI_GROUPS.map((g, i) => (
                <div key={i} className="border-l-2 border-[#C5A47E] pl-3">
                  <span className="block font-bold text-zinc-900">{g.title[lang]}</span>
                  <span className="text-zinc-500 text-xs">{g.sub[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Pure Textile Product Showcase (Towels, Bathrobes & Bath Mat) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border border-[#C5A47E]/40 bg-[#09090B] shadow-[0_28px_65px_-18px_rgba(0,0,0,0.22)] group">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/textile-poster.jpg"
                  alt={IMAGE_BADGE_TITLE[lang]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/60 via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-200">
                  <span>MERKEZEFENDİ • AKÇEŞME</span>
                  <span className="text-[#E5C99B]">%100 DENİZLİ PAMUĞU</span>
                </div>
              </div>
              <div className="bg-[#09090B] text-white px-4 sm:px-6 py-4 flex items-center justify-between gap-3 border-t border-[#C5A47E]/30">
                <div className="min-w-0">
                  <span className="block font-brand text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] text-gold-metallic uppercase">
                    {IMAGE_BADGE_TITLE[lang]}
                  </span>
                  <span className="text-[11px] sm:text-xs text-zinc-300 block mt-0.5">
                    {IMAGE_BADGE_SUB[lang]}
                  </span>
                </div>
                <span className="text-xs text-[#D4AF7A] font-bold whitespace-nowrap shrink-0">
                  {IMAGE_GRADE_LABEL[lang]}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* High-Contrast Luxury Editorial Metrics Ribbon */}
        <div className="mt-12 sm:mt-16 rounded-xl bg-[#09090B] border border-[#C5A47E]/40 p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 shadow-[0_24px_55px_-16px_rgba(0,0,0,0.3)]">
          {STATS_RIBBON.map((stat, idx) => (
            <div
              key={idx}
              className="border-l-2 border-[#D4AF7A] pl-4 flex flex-col justify-center"
            >
              <span className="font-luxury text-2xl xl:text-3xl font-bold text-gold-metallic leading-tight">
                {stat.value[lang]}
              </span>
              <span className="text-xs sm:text-sm text-zinc-300 mt-1 leading-snug">
                {stat.label[lang]}
              </span>
            </div>
          ))}
        </div>

        {/* 01 - 03 Architectural Quality Grade Comparison Guide (1. 2. 3. Kalite) */}
        <div className="mt-14 pt-12 border-t border-zinc-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A743E]">
                  {QUALITY_GUIDE_EYEBROW[lang]}
                </p>
              </div>
              <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                {QUALITY_GUIDE_TITLE[lang]}
              </h3>
            </div>
            <a
              href="#iletisim"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#9A743E] hover:text-zinc-950 transition-colors underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>{QUALITY_GUIDE_CTA[lang]}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {QUALITY_GRADES.map((grade) => {
              const isDark = grade.variant === 'dark';
              const isStone = grade.variant === 'stone';
              return (
                <div
                  key={grade.key}
                  className={`relative rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                    isDark
                      ? 'bg-[#09090B] text-white border border-[#C5A47E]/55 shadow-[0_24px_55px_-16px_rgba(0,0,0,0.34)]'
                      : isStone
                        ? 'bg-[#FAF8F5] text-zinc-900 border border-zinc-200 hover:border-[#C5A47E] hover:shadow-[0_18px_40px_-18px_rgba(154,116,62,0.22)]'
                        : 'bg-white text-zinc-900 border border-zinc-200 hover:border-[#C5A47E] hover:shadow-[0_18px_40px_-18px_rgba(154,116,62,0.22)]'
                  }`}
                >
                  {isDark && (
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF7A] to-transparent"
                    />
                  )}
                  <div>
                    <div
                      className={`flex items-center justify-between pb-4 mb-4 border-b ${
                        isDark ? 'border-white/10' : 'border-zinc-200'
                      }`}
                    >
                      <span
                        className={`text-xs font-bold tracking-[0.18em] uppercase ${
                          isDark ? 'text-[#D4AF7A]' : 'text-[#9A743E]'
                        }`}
                      >
                        {grade.code[lang]}
                      </span>
                      <span
                        className={`text-[11px] font-semibold ${
                          isDark ? 'text-[#E5C99B]' : 'text-zinc-500'
                        }`}
                      >
                        {grade.tag[lang]}
                      </span>
                    </div>
                    <h4
                      className={`font-luxury text-xl font-bold mb-2.5 ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}
                    >
                      {grade.title[lang]}
                    </h4>
                    <p
                      className={`text-sm leading-relaxed mb-5 ${
                        isDark ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {grade.desc[lang]}
                    </p>
                  </div>
                  <dl
                    className={`space-y-2 pt-4 border-t text-xs ${
                      isDark ? 'border-white/10' : 'border-zinc-200'
                    }`}
                  >
                    <div className="flex justify-between gap-2">
                      <dt className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>
                        {grade.spec1Label[lang]}
                      </dt>
                      <dd
                        className={`font-semibold text-right ${
                          isDark ? 'text-white' : 'text-zinc-900'
                        }`}
                      >
                        {grade.spec1Value[lang]}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>
                        {grade.spec2Label[lang]}
                      </dt>
                      <dd
                        className={`font-semibold text-right ${
                          isDark ? 'text-[#E5C99B]' : 'text-[#9A743E]'
                        }`}
                      >
                        {grade.spec2Value[lang]}
                      </dd>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>
        </div>

        {/* 01 - 04 Architectural Wholesale Order & 81-Province Shipping Process Band */}
        <div className="mt-12 rounded-xl bg-[#09090B] text-white border border-[#C5A47E]/40 overflow-hidden shadow-[0_26px_60px_-18px_rgba(0,0,0,0.32)]">
          <div className="px-6 sm:px-8 py-6 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-4 bg-gradient-to-r from-[#D4AF7A]/10 via-transparent to-transparent">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-7 h-[1.5px] bg-[#D4AF7A] shrink-0" />
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold-metallic">
                  {SHIPPING_PROCESS_EYEBROW[lang]}
                </p>
              </div>
              <h3 className="font-luxury text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
                {SHIPPING_PROCESS_TITLE[lang]}
              </h3>
            </div>
            <a
              href="#iletisim"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#E5C99B] hover:text-white transition-colors underline decoration-[#C5A47E]/60 underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>{SHIPPING_PROCESS_CTA[lang]}</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF7A] shrink-0" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
            {SHIPPING_STEPS.map((step, idx) => (
              <div
                key={step.num}
                className={`p-6 sm:p-7 flex flex-col justify-between transition-colors duration-300 hover:bg-white/[0.03] ${
                  idx >= 2 ? 'sm:border-t lg:border-t-0 border-white/10' : ''
                } ${idx % 2 === 1 ? 'sm:border-l lg:border-l border-white/10' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-luxury text-2xl sm:text-3xl font-bold text-gold-metallic leading-none">
                      {step.num}
                    </span>
                    {idx < SHIPPING_STEPS.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="hidden lg:inline-flex items-center text-xs text-[#C5A47E]/60"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF7A]">
                        81 İL
                      </span>
                    )}
                  </div>
                  <h4 className="font-display text-base font-bold text-white mb-2 leading-snug">
                    {step.title[lang]}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                    {step.desc[lang]}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10">
                  <span className="text-[11px] font-semibold tracking-wide text-[#E5C99B]">
                    {step.meta[lang]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 01 - 04 Architectural Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 mt-12 pt-12 border-t border-zinc-200">
          {PILLARS.map((item) => (
            <div
              key={item.num}
              className="group relative p-6 rounded-xl bg-[#FAF8F5] border border-zinc-200/90 hover:border-[#C5A47E] hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-15px_rgba(154,116,62,0.22)] transition-all duration-300"
            >
              <div
                aria-hidden="true"
                className="w-6 h-[1.5px] bg-[#C5A47E] mb-3 transition-all duration-300 group-hover:w-12"
              />
              <span className="block font-luxury text-lg font-bold text-[#9A743E] mb-2">
                {item.num}
              </span>
              <h3 className="text-base font-bold text-zinc-900 mb-2 leading-snug">
                {item.title[lang]}
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{item.desc[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutWorkshop;
