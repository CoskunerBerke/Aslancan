import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle2,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { Language, LocalizedText } from '../data/productsData';

interface ContactSectionProps {
  lang: Language;
  selectedProduct?: string;
}

const QUICK_PRODUCTS_BY_LANG: Record<Language, string[]> = {
  tr: [
    'Havlu & Otel Havlusu',
    'Yetişkin & Çocuk Bornoz',
    'Nevresim & Çarşaf',
    'Paspas & Sıvı Geçirmez Alez',
    'Ev Tekstili & Masa Örtüsü',
    'Kiloluk Stok Havlu',
  ],
  en: [
    'Towels & Hotel Towels',
    'Adult & Kids Bathrobes',
    'Duvet Sets & Sheets',
    'Bath Mats & Waterproof Protectors',
    'Home Textiles & Tablecloths',
    'Per-Kg Stock Towels',
  ],
  de: [
    'Handtücher & Hotelhandtücher',
    'Bademäntel (Erw. & Kinder)',
    'Bettwäsche & Spannbettlaken',
    'Badematten & Matratzenschoner',
    'Heimtextilien & Tischdecken',
    'Kiloware Lagerhandtücher',
  ],
  bg: [
    'Кърпи и хотелски кърпи',
    'Халати (възрастни и деца)',
    'Спални комплекти и чаршафи',
    'Постелки и протектори',
    'Домашен текстил и покривки',
    'Стокови кърпи на кг',
  ],
};

const FAQ_ITEMS: { num: string; q: LocalizedText; a: LocalizedText }[] = [
  {
    num: '01',
    q: {
      tr: '1. kalite, 2. kalite ve 3. kalite havlu ile bornoz satışınız var mı?',
      en: 'Do you supply 1st quality, 2nd quality, and 3rd quality towels and bathrobes?',
      de: 'Verkaufen Sie Handtücher und Bademäntel in 1., 2. und 3. Qualität?',
      bg: 'Предлагате ли хавлиени кърпи и халати в 1-во, 2-ро и 3-то качество?',
    },
    a: {
      tr: 'Evet. Aslancan Tekstil Denizli merkez depomuzda hem 1. sınıf kusursuz dokuma havlu ve bornozlar hem de ekonomik fiyat avantajı arayan mağaza, toptancı ve işletmeler için 2. kalite, 3. kalite ve ihracat fazlası kiloluk stok havlu ve bornoz grupları sürekli mevcuttur.',
      en: 'Yes. At our Denizli central warehouse, we continuously stock flawless 1st-grade towels and bathrobes alongside cost-effective 2nd quality, 3rd quality, and export-surplus per-kilo options for stores, wholesalers, and businesses.',
      de: 'Ja. In unserem Zentrallager in Denizli führen wir durchgehend erstklassige 1. Wahl sowie preiswerte 2. und 3. Qualität bei Handtüchern und Bademänteln.',
      bg: 'Да. В централния ни склад в Денизли поддържаме постоянно 1-во качество, както и икономични 2-ро и 3-то качество хавлиени кърпи и халати.',
    },
  },
  {
    num: '02',
    q: {
      tr: 'Havlu ve bornoz satan mağazalara, büyük ve küçük işletmelere gönderim yapıyor musunuz?',
      en: 'Do you supply towel & bathrobe stores as well as large and small businesses?',
      de: 'Beliefern Sie Handtuch- und Bademantelgeschäfte sowie große und kleine Betriebe?',
      bg: 'Снабдявате ли магазини за кърпи и халати, както и големи и малки предприятия?',
    },
    a: {
      tr: 'Evet. Havlu satan mağazalara, bornoz satan işletmelere, çeyiz/ev tekstili dükkanlarına, büyük ve küçük ölçekli tüm işletmelere, yurtlara, spa/hamam tesislerine ve otellere hem toptan hem de sayıya göre perakende sevkiyat yapıyoruz.',
      en: 'Yes. We supply towel and bathrobe retailers, home textile stores, large and small commercial businesses, dormitories, spas, and hotels with both wholesale and quantity-based retail orders.',
      de: 'Ja. Wir beliefern Fachhändler für Handtücher und Bademäntel, Heimtextilgeschäfte, große und kleine Unternehmen, Wohnheime, Spas und Hotels im Groß- und Einzelhandel.',
      bg: 'Да. Снабдяваме магазини за кърпи и халати, търговци на домашен текстил, големи и малки фирми, общежития, СПА центрове и хотели на едро и дребно.',
    },
  },
  {
    num: '03',
    q: {
      tr: 'Hangi ürünleri satıyorsunuz? Nevresim takımı, paspas ve sıvı geçirmez alez mevcut mu?',
      en: 'Which products do you sell? Do you stock duvet cover sets, bath mats, and waterproof protectors?',
      de: 'Welche Produkte führen Sie? Gibt es auch Bettwäsche, Badematten und Matratzenschoner?',
      bg: 'Какви продукти продавате? Имате ли спални комплекти, постелки и непромокаеми протектори?',
    },
    a: {
      tr: 'Stoklarımızda 30x50, 50x90, 70x140 ve 90x150 cm havlu ve otel havluları, yetişkin (S-XXL) ve çocuk bornozları, çizgili saten ve pamuk ranforce nevresim takımları, lastikli/düz çarşaflar, 50x70 ayak izli banyo paspasları, sıvı geçirmez yatak koruyucu alezler ve kiloluk stok havlular bulunmaktadır.',
      en: 'We stock 30x50, 50x90, 70x140, and 90x150 cm towels and hotel towels, adult (S-XXL) and kids bathrobes, striped sateen and cotton ranforce duvet sets, fitted/flat sheets, 50x70 footprint bath mats, waterproof mattress protectors, and per-kilo stock towels.',
      de: 'Wir führen 30x50, 50x90, 70x140 und 90x150 cm Handtücher, Erwachsenen- (S-XXL) und Kinderbademäntel, Streifensatin- und Ranforce-Bettwäsche, Spannbettlaken, 50x70 Badematten, wasserdichte Matratzenschoner und Kiloware.',
      bg: 'Предлагаме кърпи 30x50, 50x90, 70x140 и 90x150 см, халати за възрастни (S-XXL) и деца, раирани сатенени и памучни спални комплекти, чаршафи с ластик, постелки за баня 50x70, непромокаеми протектори и кърпи на кг.',
    },
  },
  {
    num: '04',
    q: {
      tr: 'Türkiye’nin 81 iline ambar ve kargo ile teslimat yapıyor musunuz?',
      en: 'Do you ship across all 81 provinces of Turkey via freight and cargo?',
      de: 'Liefern Sie per Spedition und Fracht in alle 81 Provinzen der Türkei?',
      bg: 'Извършвате ли доставки до всички 81 области чрез спедиция и карго?',
    },
    a: {
      tr: 'Evet. Denizli Merkezefendi Akçeşme 2612 Sokak No: 28/2 merkez depomuzdan Türkiye’nin 81 iline anlaşmalı ambarlar ve kargo firmalarıyla aynı gün hızlı sevkiyat çıkışı sağlıyoruz.',
      en: 'Yes. From our central warehouse in Denizli (Merkezefendi / Akcesme 2612 St. No: 28/2), we dispatch orders daily to all 81 provinces via partnered freight and cargo lines.',
      de: 'Ja. Von unserem Zentrallager in Denizli (Merkezefendi / Akcesme 2612 Str. Nr. 28/2) aus versenden wir täglich per Spedition und Paketdienst in alle 81 Provinzen.',
      bg: 'Да. От централния ни склад в Денизли (Меркезефенди / кв. Акчешме, ул. 2612 № 28/2) изпращаме ежедневно до всички 81 области чрез спедиторски и карго фирми.',
    },
  },
  {
    num: '05',
    q: {
      tr: 'Denizli’de toptan havlu ve bornoz nereden alınır?',
      en: 'Where can I buy wholesale towels and bathrobes in Denizli?',
      de: 'Wo kann man in Denizli Handtücher und Bademäntel im Großhandel kaufen?',
      bg: 'Откъде мога да закупя кърпи и халати на едро в Денизли?',
    },
    a: {
      tr: 'Denizli Merkezefendi Akçeşme Mah. 2612 Sokak No: 28/2 adresindeki Aslancan Tekstil merkez deposundan aracı komisyonu olmadan 1. kalite, 2. kalite ve 3. kalite toptan ve perakende havlu, otel havlusu, bornoz, nevresim takımı, banyo paspası ve sıvı geçirmez alez alınabilir. İletişim: 0535 823 58 85.',
      en: 'You can purchase 1st, 2nd, and 3rd quality wholesale and retail towels, hotel towels, bathrobes, duvet cover sets, bath mats, and waterproof protectors directly without middlemen at Aslancan Textile Denizli (Akcesme Mah. 2612 St. No: 28/2, Tel: +90 535 823 58 85).',
      de: 'Bei Aslancan Textil in Denizli (Akcesme Mah. 2612 Str. Nr. 28/2, Tel: +90 535 823 58 85) erhalten Sie Handtücher, Hotelhandtücher, Bademäntel, Bettwäsche und Matratzenschoner in 1., 2. und 3. Qualität direkt ab Lager.',
      bg: 'В централния склад на Асланджан Текстил в Денизли (кв. Акчешме, ул. 2612 № 28/2, тел: +90 535 823 58 85) можете да закупите директно кърпи, халати, спално бельо и протектори в 1-во, 2-ро и 3-то качество.',
    },
  },
  {
    num: '06',
    q: {
      tr: 'Otel havlusunda 20/2 çift kat ring iplik ile 16/1 iplik arasındaki fark nedir?',
      en: 'What is the difference between 20/2 double-ply ring yarn and 16/1 yarn in hotel towels?',
      de: 'Was ist der Unterschied zwischen 20/2 Ringzwirn und 16/1 Garn bei Hotelhandtüchern?',
      bg: 'Каква е разликата между прежда 20/2 двоен ринг и 16/1 при хотелските кърпи?',
    },
    a: {
      tr: '20/2 çift kat ring iplik iki bükümlü yapısıyla yüksek ısılı (60–90 derece) endüstriyel yıkamalara, sıkmaya ve ağartıcıya karşı maksimum dayanım sağlar. 16/1 tek kat pamuk iplik ise daha hafif, hızlı kuruyan ve ekonomik maliyetli bir otel, apart ve yurt alternatifidir.',
      en: '20/2 double-ply ring yarn uses two twisted plies for maximum durability under high-temperature (60–90°C) industrial laundering and bleaching. 16/1 single-ply cotton yarn is a lighter, faster-drying, and more economical option for apartments, dorms, and budget properties.',
      de: '20/2 Ringzwirn besteht aus zwei verzwirnten Fäden und bietet maximale Haltbarkeit bei industriellen Kochwäschen (60–90°C). 16/1 Einfädiges Baumwollgarn ist leichter, trocknet schneller und ist besonders wirtschaftlich.',
      bg: 'Двойно пресуканата ринг прежда 20/2 осигурява максимална здравина при високотемпературно промишлено пране (60–90°C), докато 16/1 е по-лека, по-бързосъхнеща и икономична алтернатива.',
    },
  },
];

const TEXTS: Record<string, LocalizedText> = {
  badge: {
    tr: 'BİZE ULAŞIN • DOĞRUDAN SİPARİŞ',
    en: 'CONTACT US • DIRECT ORDER',
    de: 'KONTAKT • DIREKTBESTELLUNG',
    bg: 'КОНТАКТИ • ДИРЕКТНА ПОРЪЧКА',
  },
  title: {
    tr: 'Hızlı Teklif & Sipariş Formu',
    en: 'Direct Quote & Order Desk',
    de: 'Direkt-Anfrage & Bestellung',
    bg: 'Бърза оферта и поръчка',
  },
  subtitle: {
    tr: 'Talebiniz doğrudan 0535 823 58 85 hattımıza iletilir.',
    en: 'Your request goes directly to our 0535 823 58 85 line.',
    de: 'Ihre Anfrage geht direkt an unsere Hotline 0535 823 58 85.',
    bg: 'Запитването Ви пристига директно на 0535 823 58 85.',
  },
  phoneHeader: {
    tr: 'SİPARİŞ & WHATSAPP HATTI',
    en: 'DIRECT ORDER & WHATSAPP',
    de: 'BESTELL- & WHATSAPP-HOTLINE',
    bg: 'ПОРЪЧКИ И WHATSAPP ЛИНИЯ',
  },
  addressHeader: {
    tr: 'ADRES & MERKEZ DEPO',
    en: 'ADDRESS & WAREHOUSE',
    de: 'ADRESSE & ZENTRALLAGER',
    bg: 'АДРЕС И ЦЕНТРАЛЕН СКЛАД',
  },
  addressValue: {
    tr: 'Akçeşme Mah. 2612 Sokak No: 28/2 Merkezefendi / Denizli',
    en: 'Akcesme Mah. 2612 St. No: 28/2 Merkezefendi / Denizli',
    de: 'Akcesme Mah. 2612 Str. Nr. 28/2 Merkezefendi / Denizli',
    bg: 'кв. Акчешме, ул. 2612 № 28/2 Меркезефенди / Денизли',
  },
  hoursHeader: {
    tr: 'ÇALIŞMA SAATLERİ',
    en: 'WORKING HOURS',
    de: 'ÖFFNUNGSZEITEN',
    bg: 'РАБОТНО ВРЕМЕ',
  },
  hoursValue: {
    tr: 'Pazartesi – Cumartesi: 08:30 – 18:00',
    en: 'Monday – Saturday: 08:30 – 18:00',
    de: 'Montag – Samstag: 08:30 – 18:00 Uhr',
    bg: 'Понеделник – Събота: 08:30 – 18:00 ч.',
  },
  hoursDesc: {
    tr: 'Toptan & adetli perakende • 81 ile aynı gün ambar sevkiyatı.',
    en: 'Wholesale & quantity retail • Same-day 81-province freight.',
    de: 'Groß- & Einzelhandel • Versand in alle 81 Provinzen.',
    bg: 'На едро и дребно • Доставка във всички 81 области.',
  },
  callBtn: {
    tr: '0535 823 58 85 Ara',
    en: 'Call 0535 823 58 85',
    de: '0535 823 58 85 Anrufen',
    bg: 'Обадете се: 0535 823 58 85',
  },
  waBtn: {
    tr: 'WhatsApp Hattı',
    en: 'WhatsApp Line',
    de: 'WhatsApp-Kontakt',
    bg: 'WhatsApp връзка',
  },
  formTitle: {
    tr: 'Ürün Talep Formu',
    en: 'Product Request Form',
    de: 'Produktanfrage',
    bg: 'Заявка за продукти',
  },
  formSub: {
    tr: 'WhatsApp veya e-posta ile anında depo fiyatı alın.',
    en: 'Receive warehouse pricing instantly via WhatsApp or email.',
    de: 'Sofortige Lagerpreise per WhatsApp oder E-Mail.',
    bg: 'Получете складова цена веднага по WhatsApp или имейл.',
  },
  field1Label: {
    tr: '1. İsim Soyisim / Firma *',
    en: '1. Full Name / Company *',
    de: '1. Name / Firma *',
    bg: '1. Име / Фирма *',
  },
  field1Placeholder: {
    tr: 'Örn: Ahmet Yılmaz / Grand Otel',
    en: 'e.g., Ahmet Yilmaz / Grand Hotel',
    de: 'z. B. Max Mustermann / Grand Hotel',
    bg: 'напр. Иван Иванов / Хотел Гранд',
  },
  field2Label: {
    tr: '2. Telefon Numaranız *',
    en: '2. Phone Number *',
    de: '2. Telefonnummer *',
    bg: '2. Телефонен номер *',
  },
  field2Placeholder: {
    tr: 'Örn: 05XX XXX XX XX',
    en: 'e.g., +90 5XX XXX XX XX',
    de: 'z. B. +49 / +90 5XX XXX XX XX',
    bg: 'напр. +359 / +90 5XX XXX XX XX',
  },
  field3Label: {
    tr: '3. Şehir / Ülke *',
    en: '3. City / Country *',
    de: '3. Stadt / Land *',
    bg: '3. Град / Държава *',
  },
  field3Placeholder: {
    tr: 'Örn: İstanbul, Antalya, Ankara, Denizli...',
    en: 'e.g., Istanbul, Antalya, Berlin, Sofia...',
    de: 'z. B. Berlin, München, Istanbul, Denizli...',
    bg: 'напр. София, Пловдив, Варна, Денизли...',
  },
  field4Label: {
    tr: '4. Ürün, Ebat & Miktar *',
    en: '4. Product, Size & Quantity *',
    de: '4. Produkt, Größe & Menge *',
    bg: '4. Продукт, размер и количество *',
  },
  field4Placeholder: {
    tr: 'Örn: 50x90 ve 70x140 havlu 100 adet, 20 adet L bornoz...',
    en: 'e.g., 100 pcs 50x90 & 70x140 towels, 20 size L bathrobes...',
    de: 'z. B. 100 Stk. 50x90 & 70x140 Handtücher, 20 Bademäntel L...',
    bg: 'напр. 100 бр. кърпи 50x90 и 70x140, 20 халата L...',
  },
  sentNotice: {
    tr: 'Talebiniz 0535 823 58 85 numarasına iletilmek üzere hazırlandı.',
    en: 'Your request has been prepared for 0535 823 58 85.',
    de: 'Ihre Anfrage wurde für 0535 823 58 85 vorbereitet.',
    bg: 'Заявката Ви е подготвена за 0535 823 58 85.',
  },
  submitPrimary: {
    tr: 'WhatsApp ile Gönder',
    en: 'Send via WhatsApp',
    de: 'Per WhatsApp senden',
    bg: 'Изпрати по WhatsApp',
  },
  submitSecondary: {
    tr: 'E-Posta ile İlet',
    en: 'Send via Email',
    de: 'Per E-Mail senden',
    bg: 'Изпрати по имейл',
  },
  faqHeading: {
    tr: 'Sıkça Sorulan Sorular',
    en: 'Frequently Asked Questions',
    de: 'Häufig gestellte Fragen',
    bg: 'Често задавани въпроси',
  },
  faqEyebrow: {
    tr: 'TEDARİK & SEVKİYAT BİLGİLERİ',
    en: 'SUPPLY & SHIPPING FAQ',
    de: 'LIEFER- & BESTELLINFOS',
    bg: 'ВЪПРОСИ И ДОСТАВКА',
  },
  qualityLabel: {
    tr: 'Kalite Sınıfı',
    en: 'Quality Grade',
    de: 'Qualitätsstufe',
    bg: 'Качество',
  },
  mapEyebrow: {
    tr: 'DENİZLİ MERKEZ DEPO',
    en: 'DENIZLI CENTRAL WAREHOUSE',
    de: 'ZENTRALLAGER DENIZLI',
    bg: 'ЦЕНТРАЛЕН СКЛАД ДЕНИЗЛИ',
  },
  mapDirections: {
    tr: 'Yol Tarifi Al',
    en: 'Get Directions',
    de: 'Route öffnen',
    bg: 'Упътване',
  },
  ctaEyebrow: {
    tr: 'MERKEZEFENDİ / DENİZLİ • DOĞRUDAN DEPO',
    en: 'MERKEZEFENDI / DENIZLI • DIRECT WAREHOUSE',
    de: 'MERKEZEFENDI / DENIZLI • DIREKTLAGER',
    bg: 'МЕРКЕЗЕФЕНДИ / ДЕНИЗЛИ • ДИРЕКТЕН СКЛАД',
  },
  ctaTitleStart: {
    tr: 'Toptan & Perakende Alımda',
    en: 'Wholesale & Retail Supply at',
    de: 'Groß- & Einzelhandel zu',
    bg: 'На едро и дребно по',
  },
  ctaTitleAccent: {
    tr: 'Doğrudan Depo Fiyatı.',
    en: 'Direct Warehouse Rates.',
    de: 'Direkt-Lagerpreisen.',
    bg: 'директни складови цени.',
  },
  ctaDesc: {
    tr: '1., 2. ve 3. kalite havlu, bornoz, nevresim ve alezde aracısız Denizli depo fiyatları.',
    en: '1st, 2nd & 3rd grade towels, bathrobes, bedding, and protectors direct from Denizli.',
    de: 'Handtücher, Bademäntel, Bettwäsche & Matratzenschoner in 1.–3. Wahl direkt ab Denizli.',
    bg: 'Кърпи, халати, спално бельо и протектори в 1–3 качество директно от Денизли.',
  },
  ctaMetric1Title: {
    tr: 'Aracısız Depo Fiyatı',
    en: 'Direct Warehouse Price',
    de: 'Direkt ab Lager',
    bg: 'Директна складова цена',
  },
  ctaMetric2Title: {
    tr: 'Aynı Gün Ambar Çıkışı',
    en: 'Same-Day Dispatch',
    de: 'Versand am selben Tag',
    bg: 'Изпращане в същия ден',
  },
  ctaMetric3Title: {
    tr: '1. 2. 3. Kalite Stok',
    en: '1st, 2nd & 3rd Grade',
    de: '1., 2. & 3. Wahl ab Lager',
    bg: 'Наличност 1–3 качество',
  },
  ctaDeskEyebrow: {
    tr: 'DOĞRUDAN SİPARİŞ MASASI',
    en: 'DIRECT ORDER DESK',
    de: 'DIREKT-BESTELLSERVICE',
    bg: 'ДИРЕКТНИ ПОРЪЧКИ',
  },
  ctaWaAction: {
    tr: 'WhatsApp’tan Fiyat Listesi İste',
    en: 'Request Price List on WhatsApp',
    de: 'Preisliste per WhatsApp',
    bg: 'Ценова листа по WhatsApp',
  },
  ctaCallAction: {
    tr: '0535 823 58 85 — Doğrudan Ara',
    en: '0535 823 58 85 — Call Direct',
    de: '0535 823 58 85 — Direkt anrufen',
    bg: '0535 823 58 85 — Обадете се',
  },
  ctaRiskReversal: {
    tr: 'Aracısız Depo Fiyatı • Aynı Gün Ambar Çıkışı',
    en: 'Direct Warehouse Pricing • Same-Day Freight Dispatch',
    de: 'Direkt ab Lager ohne Zwischenhändler • Versand am selben Tag',
    bg: 'Директна складова цена • Изпращане в същия ден',
  },
};

const QUALITY_OPTIONS_BY_LANG: Record<Language, string[]> = {
  tr: [
    '1. Kalite (Vitrin & Otel)',
    '2. Kalite (Ekonomik)',
    '3. Kalite / Kiloluk Stok',
    '1. 2. 3. Kalite Karışık Teklif',
  ],
  en: [
    '1st Quality (Retail & Hotel)',
    '2nd Quality (Value)',
    '3rd Quality / Per-Kg Stock',
    'Mixed 1st–3rd Grade Quote',
  ],
  de: [
    '1. Qualität (Fachhandel & Hotel)',
    '2. Qualität (Preiswert)',
    '3. Qualität / Kiloware',
    'Kombi-Angebot (1.–3. Wahl)',
  ],
  bg: [
    '1-во качество (Магазин и Хотел)',
    '2-ро качество (Икономично)',
    '3-то качество / На кг',
    'Комбинирана оферта (1–3 кач.)',
  ],
};

function sanitizeInput(val: string): string {
  return val.replace(/[\u0000-\u001F\u007F<>]/g, '').trim();
}

const ContactSection: React.FC<ContactSectionProps> = ({ lang, selectedProduct }) => {
  const [fullName, setFullName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userCity, setUserCity] = useState('');
  const [qualityIdx, setQualityIdx] = useState<number>(0);
  const [requestedProduct, setRequestedProduct] = useState('');
  const [sentNotice, setSentNotice] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(-1);

  const ctaShellRef = useRef<HTMLDivElement | null>(null);

  const quickProducts = QUICK_PRODUCTS_BY_LANG[lang];
  const qualityOptions = QUALITY_OPTIONS_BY_LANG[lang];
  const qualityGrade = qualityOptions[qualityIdx] || qualityOptions[0];

  const canUsePointerFx = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleCtaSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const shell = ctaShellRef.current;
    if (!shell || !canUsePointerFx()) return;
    const rect = shell.getBoundingClientRect();
    shell.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    shell.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
    shell.style.setProperty('--spot', '1');
  };

  const handleCtaSpotlightLeave = () => {
    const shell = ctaShellRef.current;
    if (!shell) return;
    shell.style.setProperty('--spot', '0');
  };

  const handleMagneticMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canUsePointerFx()) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(-7, Math.min(7, (e.clientX - (rect.left + rect.width / 2)) * 0.12));
    const dy = Math.max(-5, Math.min(5, (e.clientY - (rect.top + rect.height / 2)) * 0.22));
    el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'translate3d(0, 0, 0)';
  };

  useEffect(() => {
    if (selectedProduct) {
      setRequestedProduct(sanitizeInput(selectedProduct));
    }
  }, [selectedProduct]);

  const buildDirectMessage = () => {
    const cleanName = sanitizeInput(fullName);
    const cleanPhone = sanitizeInput(userPhone);
    const cleanCity = sanitizeInput(userCity);
    const cleanProduct = sanitizeInput(requestedProduct);

    return [
      `Merhaba Aslancan Tekstil, web sitenizden yeni bir ürün / fiyat talebi var:`,
      ``,
      `• İsim Soyisim / Firma: ${cleanName}`,
      `• Telefon Numarası: ${cleanPhone}`,
      `• Bulunduğu Şehir: ${cleanCity}`,
      `• Tercih Edilen Kalite: ${qualityGrade}`,
      `• İstediği Ürün / Detay: ${cleanProduct}`,
    ].join('\n');
  };

  const handleSendToPhone = (e: React.FormEvent) => {
    e.preventDefault();
    const message = buildDirectMessage();
    setSentNotice(true);
    window.open(
      `https://wa.me/905358235885?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleSendMailAndPhone = () => {
    if (!fullName.trim() || !userPhone.trim() || !userCity.trim() || !requestedProduct.trim()) {
      const formEl = document.getElementById('bize-ulasin-form') as HTMLFormElement | null;
      if (formEl) formEl.reportValidity();
      return;
    }
    const message = buildDirectMessage();
    const subject = `Aslancan Tekstil Teklif Talebi — ${sanitizeInput(fullName)} (${sanitizeInput(userCity)})`;
    setSentNotice(true);
    window.location.href = `mailto:yaslancan027@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  };

  return (
    <section
      id="iletisim"
      className="py-16 sm:py-24 bg-[#F6F3EC] bg-linen-weave border-t border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Live Mouse-Tracking Spotlight + Magnetic CTA Showcase (cta.gallery) */}
        <div
          ref={ctaShellRef}
          onMouseMove={handleCtaSpotlightMove}
          onMouseLeave={handleCtaSpotlightLeave}
          style={
            {
              '--mx': '50%',
              '--my': '50%',
              '--spot': 0,
            } as React.CSSProperties
          }
          className="relative mb-14 sm:mb-20 p-[1px] rounded-2xl bg-[#C5A47E]/35 shadow-[0_30px_80px_-28px_rgba(9,9,11,0.6)] overflow-hidden"
        >
          {/* Live Cursor-Illuminated Metallic Border Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
            style={{
              opacity: 'var(--spot)',
              background:
                'radial-gradient(420px circle at var(--mx) var(--my), rgba(255, 246, 229, 0.95) 0%, rgba(212, 175, 122, 0.55) 32%, transparent 68%)',
            }}
          />

          <div className="relative rounded-[15px] bg-[#09090B] text-white overflow-hidden">
            {/* Top Specular Champagne-Gold Hairline */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF7A]/85 to-transparent"
            />

            {/* Base Faint Architectural 48px Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(212, 175, 122, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 122, 0.05) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
                maskImage:
                  'radial-gradient(ellipse 85% 85% at 28% 35%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 85% 85% at 28% 35%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 100%)',
              }}
            />

            {/* Live Cursor-Lit Champagne Grid Reveal */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: 'var(--spot)',
                backgroundImage:
                  'linear-gradient(rgba(243, 227, 195, 0.24) 1px, transparent 1px), linear-gradient(90deg, rgba(243, 227, 195, 0.24) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
                maskImage:
                  'radial-gradient(280px circle at var(--mx) var(--my), rgba(0,0,0,1) 0%, transparent 72%)',
                WebkitMaskImage:
                  'radial-gradient(280px circle at var(--mx) var(--my), rgba(0,0,0,1) 0%, transparent 72%)',
              }}
            />

            {/* Live Cursor Surface Radial Spotlight Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: 'var(--spot)',
                background:
                  'radial-gradient(520px circle at var(--mx) var(--my), rgba(212, 175, 122, 0.16) 0%, rgba(212, 175, 122, 0.05) 38%, transparent 72%)',
              }}
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Cols: Bold Concise Headline & Clean 01-03 Strip */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-[1.5px] bg-[#D4AF7A] shrink-0" />
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF7A]">
                      {TEXTS.ctaEyebrow[lang]}
                    </p>
                  </div>

                  <h2 className="font-luxury text-2xl sm:text-4xl lg:text-[2.7rem] font-bold text-white tracking-tight leading-[1.12]">
                    {TEXTS.ctaTitleStart[lang]}{' '}
                    <span className="italic text-gold-metallic block">
                      {TEXTS.ctaTitleAccent[lang]}
                    </span>
                  </h2>

                  <p className="text-zinc-300 text-sm sm:text-base mt-4 leading-relaxed max-w-xl">
                    {TEXTS.ctaDesc[lang]}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="font-luxury text-xs font-bold text-[#D4AF7A] tabular-nums shrink-0">
                      01
                    </span>
                    <p className="text-xs sm:text-[13px] font-semibold text-zinc-100">
                      {TEXTS.ctaMetric1Title[lang]}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 sm:border-l sm:border-white/10 sm:pl-4">
                    <span className="font-luxury text-xs font-bold text-[#D4AF7A] tabular-nums shrink-0">
                      02
                    </span>
                    <p className="text-xs sm:text-[13px] font-semibold text-zinc-100">
                      {TEXTS.ctaMetric2Title[lang]}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 sm:border-l sm:border-white/10 sm:pl-4">
                    <span className="font-luxury text-xs font-bold text-[#D4AF7A] tabular-nums shrink-0">
                      03
                    </span>
                    <p className="text-xs sm:text-[13px] font-semibold text-zinc-100">
                      {TEXTS.ctaMetric3Title[lang]}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Magnetic Action Stage */}
              <div className="lg:col-span-5 bg-white/[0.025] border-t lg:border-t-0 lg:border-l border-[#C5A47E]/25 p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-[#D4AF7A]">
                    {TEXTS.ctaDeskEyebrow[lang]}
                  </span>
                  <p className="text-xs font-medium text-zinc-400 mt-1.5">
                    Aslancan Tekstil — Yusuf Aslancan
                  </p>
                  <a
                    href="tel:+905358235885"
                    className="mt-2 inline-flex items-center gap-2.5 font-luxury text-2xl sm:text-3xl font-bold text-[#F3E3C3] hover:text-white transition-colors tabular-nums whitespace-nowrap"
                  >
                    <Phone className="w-5 h-5 text-[#D4AF7A] shrink-0" />
                    <span>0535 823 58 85</span>
                  </a>
                </div>

                <div className="space-y-3">
                  <a
                    href="https://wa.me/905358235885?text=Merhaba%20Aslancan%20Tekstil,%20toptan%20ve%20perakende%20güncel%20depo%20fiyat%20listesi%20almak%20istiyorum."
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseMove={handleMagneticMove}
                    onMouseLeave={handleMagneticLeave}
                    className="luxury-shimmer group w-full py-4 px-5 rounded-xl bg-gold-metallic text-zinc-950 font-bold text-sm shadow-[0_12px_30px_rgba(212,175,122,0.3)] transition-[transform,box-shadow] duration-200 ease-out flex items-center justify-between gap-3"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>{TEXTS.ctaWaAction[lang]}</span>
                    </span>
                    <span className="relative w-4 h-4 overflow-hidden shrink-0">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5" />
                      <ArrowUpRight
                        aria-hidden="true"
                        className="w-4 h-4 absolute inset-0 -translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
                      />
                    </span>
                  </a>

                  <a
                    href="tel:+905358235885"
                    onMouseMove={handleMagneticMove}
                    onMouseLeave={handleMagneticLeave}
                    className="group w-full py-3.5 px-5 rounded-xl bg-white/[0.05] hover:bg-white text-white hover:text-zinc-950 border border-[#C5A47E]/40 hover:border-white font-semibold text-sm transition-[transform,background-color,color,border-color] duration-200 ease-out flex items-center justify-between gap-3"
                  >
                    <span className="inline-flex items-center gap-2.5 tabular-nums">
                      <Phone className="w-4 h-4 text-[#D4AF7A] group-hover:text-[#9A743E] shrink-0 transition-colors" />
                      <span>{TEXTS.ctaCallAction[lang]}</span>
                    </span>
                    <span className="relative w-4 h-4 overflow-hidden shrink-0">
                      <ArrowUpRight className="w-4 h-4 text-[#D4AF7A] group-hover:text-zinc-950 transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5" />
                      <ArrowUpRight
                        aria-hidden="true"
                        className="w-4 h-4 text-zinc-950 absolute inset-0 -translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
                      />
                    </span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center gap-2.5 text-[11px] font-semibold tracking-wide text-zinc-300">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 bg-[#D4AF7A] rotate-45 shrink-0"
                  />
                  <span>{TEXTS.ctaRiskReversal[lang]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Minimal Contact Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A743E]">
                {TEXTS.badge[lang]}
              </p>
            </div>
            <h2 className="font-luxury text-2xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              {TEXTS.title[lang]}
            </h2>
          </div>
          <p className="text-zinc-600 text-xs sm:text-sm max-w-sm">
            {TEXTS.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-12 sm:mb-14">
          {/* Left: Clean Architectural Contact Ledger (5 cols) */}
          <div className="relative lg:col-span-5 bg-white rounded-2xl p-6 sm:p-9 border border-zinc-200/90 ring-1 ring-[#C5A47E]/25 shadow-[0_22px_54px_-24px_rgba(9,9,11,0.12)] flex flex-col justify-between overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#9A743E] via-[#D4AF7A] to-transparent"
            />
            <div className="divide-y divide-zinc-200/90">
              <div className="pb-6">
                <div className="flex items-center gap-2">
                  <span className="font-luxury text-xs font-bold text-[#9A743E] tabular-nums">
                    01
                  </span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                    {TEXTS.phoneHeader[lang]}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#9A743E] mt-2">
                  Aslancan Tekstil — Yusuf Aslancan
                </p>
                <a
                  href="tel:+905358235885"
                  className="font-luxury text-2xl sm:text-3xl font-bold text-zinc-900 hover:text-[#9A743E] transition-colors mt-1.5 inline-flex items-center gap-2.5 whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-[#9A743E] shrink-0" />
                  <span>0535 823 58 85</span>
                </a>
              </div>

              <div className="py-6">
                <div className="flex items-center gap-2">
                  <span className="font-luxury text-xs font-bold text-[#9A743E] tabular-nums">
                    02
                  </span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                    {TEXTS.addressHeader[lang]}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-bold text-zinc-900 mt-2 flex items-start gap-2.5 leading-snug">
                  <MapPin className="w-5 h-5 text-[#9A743E] shrink-0 mt-0.5" />
                  <span>{TEXTS.addressValue[lang]}</span>
                </p>
                <a
                  href="mailto:yaslancan027@gmail.com"
                  className="text-sm font-semibold text-zinc-700 hover:text-[#9A743E] transition-colors mt-3 inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-[#9A743E] shrink-0" />
                  <span>yaslancan027@gmail.com</span>
                </a>
              </div>

              <div className="pt-6">
                <div className="flex items-center gap-2">
                  <span className="font-luxury text-xs font-bold text-[#9A743E] tabular-nums">
                    03
                  </span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                    {TEXTS.hoursHeader[lang]}
                  </span>
                </div>
                <p className="text-base font-bold text-zinc-900 mt-2 tabular-nums">
                  {TEXTS.hoursValue[lang]}
                </p>
                <span className="text-sm text-zinc-600 block mt-1.5 leading-relaxed">
                  {TEXTS.hoursDesc[lang]}
                </span>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-200/90 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+905358235885"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#09090B] hover:bg-zinc-800 text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#D4AF7A] shrink-0" />
                <span>{TEXTS.callBtn[lang]}</span>
              </a>
              <a
                href="https://wa.me/905358235885?text=Merhaba%20Aslancan%20Tekstil,%20ürünleriniz%20ve%20fiyatlarınız%20hakkında%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-shimmer flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gold-metallic text-zinc-950 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap shadow-[0_10px_24px_rgba(212,175,122,0.28)]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{TEXTS.waBtn[lang]}</span>
              </a>
            </div>
          </div>

          {/* Right: 4-Field Direct Order & Inquiry Form (7 cols) */}
          <div className="relative lg:col-span-7 bg-white rounded-2xl p-6 sm:p-9 border border-zinc-200/90 ring-1 ring-[#C5A47E]/25 shadow-[0_22px_54px_-24px_rgba(9,9,11,0.12)] overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF7A] to-[#9A743E]"
            />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-zinc-200/90">
              <div>
                <h3 className="font-luxury text-xl sm:text-2xl font-bold text-zinc-900">
                  {TEXTS.formTitle[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 mt-1">{TEXTS.formSub[lang]}</p>
              </div>
              <a
                href="tel:+905358235885"
                className="inline-flex items-center gap-2 text-xs font-bold bg-[#09090B] hover:bg-zinc-800 text-[#E5C99B] px-3.5 py-2 rounded-lg border border-[#C5A47E]/40 transition-colors whitespace-nowrap self-start sm:self-auto shrink-0 tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF7A] shrink-0" />
                <span>0535 823 58 85</span>
              </a>
            </div>

            <form id="bize-ulasin-form" onSubmit={handleSendToPhone} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Kullanıcının İsim Soyismi */}
                <div>
                  <label
                    htmlFor="contact-fullname"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-700 mb-1.5"
                  >
                    {TEXTS.field1Label[lang]}
                  </label>
                  <input
                    id="contact-fullname"
                    name="fullName"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={TEXTS.field1Placeholder[lang]}
                    className="w-full px-3.5 py-3 rounded-xl border border-zinc-300/90 bg-[#FAF8F5]/75 hover:bg-[#FAF8F5] focus:bg-white text-zinc-900 placeholder:text-zinc-400 text-base sm:text-sm transition-all duration-200 focus:outline-none focus:border-[#9A743E] focus:ring-2 focus:ring-[#D4AF7A]/25"
                  />
                </div>

                {/* 2. Kullanıcının Telefon Numarası */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-700 mb-1.5"
                  >
                    {TEXTS.field2Label[lang]}
                  </label>
                  <input
                    id="contact-phone"
                    name="userPhone"
                    type="tel"
                    required
                    maxLength={30}
                    autoComplete="tel"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    placeholder={TEXTS.field2Placeholder[lang]}
                    className="w-full px-3.5 py-3 rounded-xl border border-zinc-300/90 bg-[#FAF8F5]/75 hover:bg-[#FAF8F5] focus:bg-white text-zinc-900 placeholder:text-zinc-400 text-base sm:text-sm transition-all duration-200 focus:outline-none focus:border-[#9A743E] focus:ring-2 focus:ring-[#D4AF7A]/25"
                  />
                </div>
              </div>

              {/* 3. Hangi Şehirde Olduğu */}
              <div>
                <label
                  htmlFor="contact-city"
                  className="block text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-700 mb-1.5"
                >
                  {TEXTS.field3Label[lang]}
                </label>
                <input
                  id="contact-city"
                  name="userCity"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="address-level2"
                  value={userCity}
                  onChange={(e) => setUserCity(e.target.value)}
                  placeholder={TEXTS.field3Placeholder[lang]}
                  className="w-full px-3.5 py-3 rounded-xl border border-zinc-300/90 bg-[#FAF8F5]/75 hover:bg-[#FAF8F5] focus:bg-white text-zinc-900 placeholder:text-zinc-400 text-base sm:text-sm transition-all duration-200 focus:outline-none focus:border-[#9A743E] focus:ring-2 focus:ring-[#D4AF7A]/25"
                />
              </div>

              {/* Kalite Sınıfı Seçici */}
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-700 mb-1.5">
                  {TEXTS.qualityLabel[lang]}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {qualityOptions.map((grade, idx) => {
                    const active = qualityIdx === idx;
                    return (
                      <button
                        key={grade}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setQualityIdx(idx)}
                        className={`relative px-2.5 py-2.5 rounded-xl border text-[11px] sm:text-xs font-semibold transition-all duration-200 text-center ${
                          active
                            ? 'bg-[#09090B] text-[#F3E3C3] border-[#C5A47E] shadow-[0_8px_20px_-8px_rgba(9,9,11,0.45)]'
                            : 'bg-[#FAF8F5] text-zinc-700 border-zinc-300/90 hover:border-[#9A743E] hover:bg-white hover:text-zinc-950'
                        }`}
                      >
                        {grade}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Hangi Ürünü / Ne İstediği */}
              <div>
                <label
                  htmlFor="contact-product"
                  className="block text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-700 mb-1.5"
                >
                  {TEXTS.field4Label[lang]}
                </label>

                {/* Quick Product Group Selector */}
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  {quickProducts.map((item) => {
                    const isSelected = requestedProduct.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setRequestedProduct((prev) => {
                            if (prev.includes(item)) return prev;
                            return prev ? `${item} — ${prev}` : `${item} `;
                          })
                        }
                        className={`text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border transition-all duration-200 ${
                          isSelected
                            ? 'bg-[#09090B] text-[#F3E3C3] border-[#09090B] shadow-sm'
                            : 'bg-[#FAF8F5] text-zinc-700 border-zinc-300/90 hover:border-[#9A743E] hover:bg-white hover:text-zinc-950'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '}
                        {item}
                      </button>
                    );
                  })}
                </div>

                <textarea
                  id="contact-product"
                  name="requestedProduct"
                  rows={3}
                  required
                  maxLength={600}
                  value={requestedProduct}
                  onChange={(e) => setRequestedProduct(e.target.value)}
                  placeholder={TEXTS.field4Placeholder[lang]}
                  className="w-full px-3.5 py-3 rounded-xl border border-zinc-300/90 bg-[#FAF8F5]/75 hover:bg-[#FAF8F5] focus:bg-white text-zinc-900 placeholder:text-zinc-400 text-base sm:text-sm transition-all duration-200 focus:outline-none focus:border-[#9A743E] focus:ring-2 focus:ring-[#D4AF7A]/25"
                />
              </div>

              {sentNotice && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/90 text-xs text-emerald-900 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{TEXTS.sentNotice[lang]}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="submit"
                  className="luxury-shimmer group w-full py-4 px-5 rounded-xl bg-gold-metallic text-zinc-950 font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-[0_12px_28px_rgba(212,175,122,0.3)] inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>{TEXTS.submitPrimary[lang]}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendMailAndPhone}
                  className="group w-full py-4 px-5 rounded-xl bg-[#09090B] hover:bg-zinc-800 text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4 text-[#D4AF7A] shrink-0" />
                  <span>{TEXTS.submitSecondary[lang]}</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* SEO-Rich Architectural FAQ Accordion (01 - 06) */}
        <div className="mb-12 sm:mb-14 bg-white rounded-2xl border border-zinc-200/90 ring-1 ring-[#C5A47E]/25 p-6 sm:p-9 shadow-[0_20px_50px_-24px_rgba(9,9,11,0.1)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-2 border-b border-zinc-200/90">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-7 h-[1.5px] bg-[#9A743E] shrink-0" />
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A743E]">
                  {TEXTS.faqEyebrow[lang]}
                </p>
              </div>
              <h3 className="font-luxury text-xl sm:text-2xl font-bold text-zinc-900">
                {TEXTS.faqHeading[lang]}
              </h3>
            </div>
            <span className="text-xs font-bold tracking-[0.2em] text-zinc-400 tabular-nums shrink-0">
              01 — 06
            </span>
          </div>

          <div className="divide-y divide-zinc-200/90">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.num}
                  className={`transition-colors duration-200 ${
                    isOpen
                      ? 'bg-[#FAF8F5]/80 border-l-2 border-l-[#9A743E] -mx-3 sm:-mx-4 px-3 sm:px-4'
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.num}`}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="font-luxury text-sm font-bold text-[#9A743E] tabular-nums shrink-0">
                        {item.num}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-zinc-900 group-hover:text-[#9A743E] transition-colors">
                        {item.q[lang]}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9A743E] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${item.num}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed pb-5 pl-8 pr-2">
                        {item.a[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Embedded Google Map (Merkezefendi / Akçeşme 2612 Sokak 28/2 Denizli) */}
        <div className="rounded-2xl overflow-hidden border border-zinc-200/90 ring-1 ring-[#C5A47E]/25 bg-white shadow-[0_22px_54px_-24px_rgba(9,9,11,0.12)]">
          <div className="px-5 sm:px-7 py-4 sm:py-5 bg-[#09090B] text-white border-b border-[#C5A47E]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF7A]">
                  {TEXTS.mapEyebrow[lang]}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block w-1 h-1 bg-[#C5A47E]/60 rotate-45"
                />
                <span className="text-[10px] font-semibold tracking-[0.14em] text-zinc-400 tabular-nums">
                  37.7885° N, 29.0812° E
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-zinc-200 mt-1">
                {TEXTS.addressValue[lang]}
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Ak%C3%A7e%C5%9Fme+Mahallesi+2612+Sokak+No+28+Merkezefendi+Denizli"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-[#D4AF7A] text-xs font-bold text-[#E5C99B] hover:text-zinc-950 border border-[#C5A47E]/35 hover:border-[#D4AF7A] transition-all whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>{TEXTS.mapDirections[lang]}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF7A] group-hover:text-zinc-950 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="h-[280px] sm:h-[360px]">
            <iframe
              title="Aslancan Tekstil — Merkezefendi Akçeşme 2612 Sokak 28/2 Denizli"
              src="https://maps.google.com/maps?q=Ak%C3%A7e%C5%9Fme+Mahallesi+2612+Sokak+No+28+Merkezefendi+Denizli&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
