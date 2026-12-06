import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import { Language, LocalizedText } from '../data/productsData';

interface ContactSectionProps {
  lang: Language;
  selectedProduct?: string;
}

const QUICK_PRODUCTS_BY_LANG: Record<Language, string[]> = {
  tr: [
    'Havlu & Otel Havlusu (1. 2. 3. Kalite — 50x90 / 70x140 / 90x150)',
    'Bornoz Grubu (1. 2. 3. Kalite — Büyük & Çocuk Bornozu)',
    'Nevresim Takımları & Lastikli / Düz Çarşaf',
    'Ayak İzli Banyo Paspası & Sıvı Geçirmez Alez',
    'Ev Tekstili & Masa Örtüsü Grubu',
    '1. 2. 3. Kalite Kiloluk Stok Havlu',
  ],
  en: [
    'Towels & Hotel Towels (1st, 2nd, 3rd Grade — 50x90 / 70x140 / 90x150)',
    'Bathrobes (1st, 2nd, 3rd Grade — Adult S-XXL & Kids)',
    'Duvet Cover Sets & Fitted / Flat Sheets',
    'Footprint Bath Mats & Waterproof Protectors',
    'Home Textiles & Tablecloths',
    '1st, 2nd, 3rd Quality Per-Kg Stock Towels',
  ],
  de: [
    'Handtücher & Hotelhandtücher (1. 2. 3. Wahl — 50x90 / 70x140 / 90x150)',
    'Bademäntel (1. 2. 3. Wahl — Erwachsene S-XXL & Kinder)',
    'Bettwäsche-Sets & Spann- / Flachbettlaken',
    'Fußmotiv-Badematten & Wasserdichte Matratzenschoner',
    'Heimtextilien & Tischdecken',
    '1. 2. 3. Qualität Lagerhandtücher pro Kg',
  ],
  bg: [
    'Кърпи и хотелски кърпи (1, 2, 3 качество — 50x90 / 70x140 / 90x150)',
    'Халати за баня (1, 2, 3 качество — Възрастни и детски)',
    'Спални комплекти и чаршафи с ластик / прави',
    'Постелки за баня и непромокаеми протектори',
    'Домашен текстил и покривки за маса',
    'Стокови кърпи на килограм (1, 2, 3 качество)',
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
    tr: 'BİZE ULAŞIN • DOĞRUDAN SİPARİŞ & FİYAT TALEBİ',
    en: 'CONTACT US • DIRECT ORDER & QUOTE REQUEST',
    de: 'KONTAKT • DIREKTBESTELLUNG & PREISANFRAGE',
    bg: 'КОНТАКТИ • ДИРЕКТНА ПОРЪЧКА И ЗАПИТВАНЕ ЗА ЦЕНА',
  },
  title: {
    tr: 'Bize Ulaşın — İstediğiniz Ürünü Doğrudan İletin',
    en: 'Contact Us — Send Your Product Request Directly',
    de: 'Kontaktieren Sie uns — Senden Sie Ihre Produktanfrage direkt',
    bg: 'Свържете се с нас — Изпратете директно Вашето запитване',
  },
  subtitle: {
    tr: 'İsim soyisminizi, telefon numaranızı, bulunduğunuz şehri ve istediğiniz ürünü yazıp gönderdiğinizde talebiniz doğrudan 0535 823 58 85 numaralı hattımıza düşer.',
    en: 'Enter your full name, phone number, city, and requested product; your inquiry is delivered directly to our 0535 823 58 85 line.',
    de: 'Geben Sie Ihren Namen, Ihre Telefonnummer, Ihre Stadt und das gewünschte Produkt ein — Ihre Anfrage wird direkt an 0535 823 58 85 gesendet.',
    bg: 'Въведете Вашите имена, телефон, град и желания продукт — запитването Ви се изпраща директно на номер 0535 823 58 85.',
  },
  phoneHeader: {
    tr: 'DOĞRUDAN SİPARİŞ & WHATSAPP HATTI',
    en: 'DIRECT ORDER & WHATSAPP LINE',
    de: 'DIREKTBESTELLUNG & WHATSAPP-HOTLINE',
    bg: 'ДИРЕКТНА ПОРЪЧКА И WHATSAPP ЛИНИЯ',
  },
  addressHeader: {
    tr: 'ADRES & MERKEZ DEPO',
    en: 'ADDRESS & HEADQUARTERS',
    de: 'ADRESSE & ZENTRALLAGER',
    bg: 'АДРЕС И ЦЕНТРАЛЕН СКЛАД',
  },
  addressValue: {
    tr: 'Merkezefendi / Akçeşme Mah. 2612 Sokak No: 28/2 — Aslancan Tekstil, Denizli',
    en: 'Merkezefendi / Akcesme Mah. 2612 St. No: 28/2 — Aslancan Textile, Denizli',
    de: 'Merkezefendi / Akcesme Mah. 2612 Str. Nr. 28/2 — Aslancan Textil, Denizli',
    bg: 'Меркезефенди / кв. Акчешме, ул. 2612 № 28/2 — Асланджан Текстил, Денизли',
  },
  hoursHeader: {
    tr: 'ÇALIŞMA SAATLERİ & SATIŞ MODELİ',
    en: 'WORKING HOURS & SALES MODEL',
    de: 'ÖFFNUNGSZEITEN & VERTRIEBSMODELL',
    bg: 'РАБОТНО ВРЕМЕ И МОДЕЛ НА ПРОДАЖБИ',
  },
  hoursValue: {
    tr: 'Pazartesi – Cumartesi: 08:30 – 18:00',
    en: 'Monday – Saturday: 08:30 – 18:00',
    de: 'Montag – Samstag: 08:30 – 18:00 Uhr',
    bg: 'Понеделник – Събота: 08:30 – 18:00 ч.',
  },
  hoursDesc: {
    tr: 'Toptan satış ağırlıklı olup sipariş adedine göre perakende alımlarda da doğrudan yardımcı olunmaktadır. Türkiye geneli 81 ilde teslimat ve ambar gönderimi sağlanır.',
    en: 'Primarily wholesale with direct support for quantity-based retail orders and freight shipping across all 81 provinces.',
    de: 'Schwerpunkt Großhandel mit direkter Unterstützung bei mengenbasierten Einzelhandelsbestellungen sowie Speditionsversand in alle 81 Provinzen.',
    bg: 'Основно търговия на едро със съдействие и при поръчки на дребно според количеството. Доставка във всички 81 области.',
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
    tr: 'Bize Ulaşın & Ürün Talep Formu',
    en: 'Contact Us & Product Request Form',
    de: 'Kontakt- & Produktanfrageformular',
    bg: 'Форма за контакт и заявка на продукти',
  },
  formSub: {
    tr: 'Bilgilerinizi doldurduğunuzda talebiniz doğrudan 0535 823 58 85 numarasına iletilir.',
    en: 'When submitted, your request is sent directly to 0535 823 58 85.',
    de: 'Nach dem Absenden wird Ihre Anfrage direkt an 0535 823 58 85 übermittelt.',
    bg: 'След попълване Вашата заявка се изпраща директно на номер 0535 823 58 85.',
  },
  field1Label: {
    tr: '1. İsim Soyisim / Firma Adı *',
    en: '1. Full Name / Company Name *',
    de: '1. Vor- und Nachname / Firmenname *',
    bg: '1. Име и фамилия / Име на фирма *',
  },
  field1Placeholder: {
    tr: 'Örn: Ahmet Yılmaz / Grand Otel',
    en: 'e.g., Ahmet Yilmaz / Grand Hotel',
    de: 'z. B. Max Mustermann / Grand Hotel',
    bg: 'напр. Иван Иванов / Хотел Гранд',
  },
  field2Label: {
    tr: '2. Telefon Numaranız *',
    en: '2. Your Phone Number *',
    de: '2. Ihre Telefonnummer *',
    bg: '2. Вашият телефонен номер *',
  },
  field2Placeholder: {
    tr: 'Örn: 05XX XXX XX XX',
    en: 'e.g., +90 5XX XXX XX XX',
    de: 'z. B. +49 / +90 5XX XXX XX XX',
    bg: 'напр. +359 / +90 5XX XXX XX XX',
  },
  field3Label: {
    tr: '3. Bulunduğunuz Şehir (İl / Ülke) *',
    en: '3. Your City / Country *',
    de: '3. Ihre Stadt / Ihr Land *',
    bg: '3. Вашият град / държава *',
  },
  field3Placeholder: {
    tr: 'Örn: İstanbul, Antalya, Ankara, İzmir, Denizli...',
    en: 'e.g., Istanbul, Antalya, Berlin, Sofia, Denizli...',
    de: 'z. B. Berlin, München, Istanbul, Antalya, Denizli...',
    bg: 'напр. София, Пловдив, Варна, Истанбул, Денизли...',
  },
  field4Label: {
    tr: '4. Hangi Ürünü İstiyorsunuz? (Ürün, Ebat ve Miktar) *',
    en: '4. Which Product Would You Like? (Product, Size & Quantity) *',
    de: '4. Welches Produkt wünschen Sie? (Produkt, Größe & Menge) *',
    bg: '4. Какъв продукт желаете? (Продукт, размер и количество) *',
  },
  field4Placeholder: {
    tr: "Örn: 50x90 ve 70x140 otel havlusu 100'er adet, 20 adet L beden bornoz ve 50 kg ihracat fazlası kiloluk havlu fiyatı istiyorum...",
    en: 'e.g., 100 pcs of 50x90 and 70x140 hotel towels, 20 pcs size L bathrobes, and 50 kg export-surplus towels...',
    de: 'z. B. je 100 Stück 50x90 und 70x140 Hotelhandtücher, 20 Stück Bademäntel Größe L und 50 kg Exportüberschuss-Handtücher...',
    bg: 'напр. по 100 бр. хотелски кърпи 50x90 и 70x140, 20 бр. халати размер L и 50 кг стокови кърпи на килограм...',
  },
  sentNotice: {
    tr: 'Talebiniz (İsim Soyisim, Telefon, Şehir ve İstediğiniz Ürün) 0535 823 58 85 numarasına iletilmek üzere hazırlandı.',
    en: 'Your request (Name, Phone, City, and Requested Product) has been prepared for 0535 823 58 85.',
    de: 'Ihre Anfrage (Name, Telefon, Stadt und gewünschtes Produkt) wurde für 0535 823 58 85 vorbereitet.',
    bg: 'Вашата заявка (Име, телефон, град и желан продукт) е подготвена за изпращане към 0535 823 58 85.',
  },
  submitPrimary: {
    tr: '0535 823 58 85 Numarasına Gönder',
    en: 'Send to 0535 823 58 85',
    de: 'An 0535 823 58 85 senden',
    bg: 'Изпрати до 0535 823 58 85',
  },
  submitSecondary: {
    tr: 'Mesaj / Mail Talebi Olarak İlet',
    en: 'Send as Message / Mail Inquiry',
    de: 'Als Nachricht / E-Mail-Anfrage senden',
    bg: 'Изпрати като съобщение / имейл заявка',
  },
  faqHeading: {
    tr: 'Sıkça Sorulan Sorular (Toptan, Perakende & Sevkiyat)',
    en: 'Frequently Asked Questions (Wholesale, Retail & Shipping)',
    de: 'Häufig gestellte Fragen (Großhandel, Einzelhandel & Versand)',
    bg: 'Често задавани въпроси (На едро, на дребно и доставка)',
  },
  faqEyebrow: {
    tr: 'MÜŞTERİ & TEDARİK BİLGİ MERKEZİ',
    en: 'CLIENT & WHOLESALE INFORMATION',
    de: 'KUNDEN- & GROSSHANDELSINFOS',
    bg: 'ИНФОРМАЦИЯ ЗА КЛИЕНТИ И ДОСТАВКИ',
  },
  qualityLabel: {
    tr: 'Tercih Edilen Kalite Sınıfı',
    en: 'Preferred Quality Grade',
    de: 'Gewünschte Qualitätsstufe',
    bg: 'Предпочитано качество',
  },
  mapEyebrow: {
    tr: 'DENİZLİ MERKEZ DEPO KONUMU',
    en: 'DENIZLI CENTRAL WAREHOUSE LOCATION',
    de: 'STANDORT ZENTRALLAGER DENIZLI',
    bg: 'ЛОКАЦИЯ НА ЦЕНТРАЛНИЯ СКЛАД В ДЕНИЗЛИ',
  },
  mapDirections: {
    tr: 'Google Haritalarda Yol Tarifi Al',
    en: 'Get Directions on Google Maps',
    de: 'Route in Google Maps öffnen',
    bg: 'Упътване в Google Карти',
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
  const [openFaq, setOpenFaq] = useState<number>(0);

  const quickProducts = QUICK_PRODUCTS_BY_LANG[lang];
  const qualityOptions = QUALITY_OPTIONS_BY_LANG[lang];
  const qualityGrade = qualityOptions[qualityIdx] || qualityOptions[0];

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
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-[1.5px] bg-[#9A743E] shrink-0" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#9A743E]">
              {TEXTS.badge[lang]}
            </p>
          </div>
          <h2 className="font-luxury text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 tracking-tight">
            {TEXTS.title[lang]}
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-3 leading-relaxed">
            {TEXTS.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-10 sm:mb-12">
          {/* Left: Clean Architectural Contact Details (5 cols) */}
          <div className="relative lg:col-span-5 bg-white rounded-xl p-5 sm:p-9 border border-[#C5A47E]/40 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.12)] flex flex-col justify-between overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#9A743E] via-[#D4AF7A] to-transparent"
            />
            <div className="divide-y divide-zinc-200">
              <div className="pb-5">
                <span className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                  {TEXTS.phoneHeader[lang]}
                </span>
                <p className="text-sm font-bold text-[#9A743E] mt-1">
                  Aslancan Tekstil — Yusuf Aslancan
                </p>
                <a
                  href="tel:+905358235885"
                  className="font-luxury text-2xl sm:text-3xl font-bold text-zinc-900 hover:text-[#9A743E] transition-colors mt-1.5 inline-flex items-center gap-2.5 whitespace-nowrap"
                >
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-[#9A743E] shrink-0" />
                  <span>0535 823 58 85</span>
                </a>
              </div>

              <div className="py-5">
                <span className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                  {TEXTS.addressHeader[lang]}
                </span>
                <p className="text-sm sm:text-base font-bold text-zinc-900 mt-1.5 flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-[#9A743E] shrink-0 mt-0.5" />
                  <span>{TEXTS.addressValue[lang]}</span>
                </p>
                <a
                  href="mailto:yaslancan027@gmail.com"
                  className="text-sm font-bold text-zinc-700 hover:text-[#9A743E] transition-colors mt-2.5 inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-[#9A743E] shrink-0" />
                  <span>yaslancan027@gmail.com</span>
                </a>
              </div>

              <div className="pt-5">
                <span className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                  {TEXTS.hoursHeader[lang]}
                </span>
                <p className="text-base font-bold text-zinc-900 mt-1">{TEXTS.hoursValue[lang]}</p>
                <span className="text-sm text-zinc-600 block mt-1 leading-relaxed">
                  {TEXTS.hoursDesc[lang]}
                </span>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-200 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+905358235885"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#09090B] hover:bg-zinc-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#D4AF7A] shrink-0" />
                <span>{TEXTS.callBtn[lang]}</span>
              </a>
              <a
                href="https://wa.me/905358235885?text=Merhaba%20Aslancan%20Tekstil,%20ürünleriniz%20ve%20fiyatlarınız%20hakkında%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-shimmer flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-gold-metallic text-zinc-950 text-sm font-bold transition-all whitespace-nowrap shadow-[0_8px_22px_rgba(212,175,122,0.25)]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{TEXTS.waBtn[lang]}</span>
              </a>
            </div>
          </div>

          {/* Right: 4-Field Direct Order & Inquiry Form (7 cols) */}
          <div className="relative lg:col-span-7 bg-white rounded-xl p-5 sm:p-9 border border-[#C5A47E]/40 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.12)] overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF7A] to-[#9A743E]"
            />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-zinc-200">
              <div>
                <h3 className="font-luxury text-xl sm:text-2xl font-bold text-zinc-900">
                  {TEXTS.formTitle[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 mt-0.5">{TEXTS.formSub[lang]}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#09090B] text-[#E5C99B] px-3.5 py-2 rounded-lg border border-[#C5A47E]/35 whitespace-nowrap self-start sm:self-auto shrink-0">
                <Phone className="w-3.5 h-3.5 text-[#D4AF7A] shrink-0" />
                <span>0535 823 58 85</span>
              </span>
            </div>

            <form id="bize-ulasin-form" onSubmit={handleSendToPhone} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Kullanıcının İsim Soyismi */}
                <div>
                  <label
                    htmlFor="contact-fullname"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5"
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
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 bg-[#FAF8F5]/60 focus:bg-white text-zinc-900 text-base sm:text-sm transition-all focus:outline-none focus:border-[#9A743E] focus:ring-2 focus:ring-[#C5A47E]/25"
                  />
                </div>

                {/* 2. Kullanıcının Telefon Numarası */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5"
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
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 bg-[#FAF8F5]/60 focus:bg-white text-zinc-900 text-base sm:text-sm transition-all focus:outline-none focus:border-[#9A743E] focus:ring-2 focus:ring-[#C5A47E]/25"
                  />
                </div>
              </div>

              {/* 3. Hangi Şehirde Olduğu */}
              <div>
                <label
                  htmlFor="contact-city"
                  className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5"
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
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 bg-[#FAF8F5]/60 focus:bg-white text-zinc-900 text-base sm:text-sm transition-all focus:outline-none focus:border-[#9A743E] focus:ring-2 focus:ring-[#C5A47E]/25"
                />
              </div>

              {/* Kalite Sınıfı Seçici */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                  {TEXTS.qualityLabel[lang]}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {qualityOptions.map((grade, idx) => {
                    const active = qualityIdx === idx;
                    return (
                      <button
                        key={grade}
                        type="button"
                        onClick={() => setQualityIdx(idx)}
                        className={`px-2.5 py-2.5 rounded-lg border text-[11px] sm:text-xs font-semibold transition-all text-center ${
                          active
                            ? 'bg-[#09090B] text-[#E5C99B] border-[#C5A47E] shadow-sm'
                            : 'bg-[#FAF8F5] text-zinc-700 border-zinc-300 hover:border-[#C5A47E] hover:text-zinc-950'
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
                  className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5"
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
                        onClick={() =>
                          setRequestedProduct((prev) => {
                            if (prev.includes(item)) return prev;
                            return prev ? `${item} — ${prev}` : `${item} `;
                          })
                        }
                        className={`text-[11px] font-semibold px-2.5 py-1.5 rounded border transition-colors ${
                          isSelected
                            ? 'bg-[#09090B] text-[#E5C99B] border-[#09090B]'
                            : 'bg-[#FAF8F5] text-zinc-700 border-zinc-300 hover:border-[#C5A47E]'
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
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 bg-[#FAF8F5]/60 focus:bg-white text-zinc-900 text-base sm:text-sm transition-all focus:outline-none focus:border-[#9A743E] focus:ring-2 focus:ring-[#C5A47E]/25"
                />
              </div>

              {sentNotice && (
                <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{TEXTS.sentNotice[lang]}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="submit"
                  className="luxury-shimmer w-full py-4 px-5 rounded-lg bg-gold-metallic text-zinc-950 font-bold text-sm transition-all shadow-[0_10px_26px_rgba(212,175,122,0.28)] inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>{TEXTS.submitPrimary[lang]}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendMailAndPhone}
                  className="w-full py-4 px-5 rounded-lg bg-[#09090B] hover:bg-zinc-800 text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4 text-[#D4AF7A] shrink-0" />
                  <span>{TEXTS.submitSecondary[lang]}</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* SEO-Rich Architectural FAQ Accordion (01 - 06) */}
        <div className="mb-12 bg-white rounded-xl border border-[#C5A47E]/40 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-7 h-[1.5px] bg-[#9A743E] shrink-0" />
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A743E]">
              {TEXTS.faqEyebrow[lang]}
            </p>
          </div>
          <h3 className="font-luxury text-xl sm:text-2xl font-bold text-zinc-900 mb-6">
            {TEXTS.faqHeading[lang]}
          </h3>
          <div className="divide-y divide-zinc-200">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.num}
                  className={`py-4 first:pt-1 last:pb-1 transition-colors ${
                    isOpen ? 'border-l-2 border-l-[#C5A47E] pl-4 -ml-4' : ''
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-luxury text-sm font-bold text-[#9A743E] shrink-0">
                        {item.num}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-zinc-900 group-hover:text-[#9A743E] transition-colors">
                        {item.q[lang]}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9A743E] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mt-2.5 pl-7">
                      {item.a[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Embedded Google Map (Merkezefendi / Akçeşme 2612 Sokak 28/2 Denizli) */}
        <div className="rounded-xl overflow-hidden border border-[#C5A47E]/40 bg-white shadow-sm">
          <div className="px-5 sm:px-6 py-4 bg-[#09090B] text-white border-b border-[#C5A47E]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF7A]">
                {TEXTS.mapEyebrow[lang]}
              </span>
              <p className="text-xs sm:text-sm font-semibold text-zinc-200 mt-0.5">
                {TEXTS.addressValue[lang]}
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Ak%C3%A7e%C5%9Fme+Mahallesi+2612+Sokak+No+28+Merkezefendi+Denizli"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E5C99B] hover:text-white transition-colors whitespace-nowrap shrink-0 underline decoration-[#C5A47E]/50 underline-offset-4"
            >
              <span>{TEXTS.mapDirections[lang]}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D4AF7A] shrink-0" />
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
