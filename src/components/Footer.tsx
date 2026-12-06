import React from 'react';
import AslancanLogo from './AslancanLogo';
import { Language, LocalizedText } from '../data/productsData';

interface FooterProps {
  lang: Language;
}

const FOOTER_BRAND: LocalizedText = {
  tr: 'ASLANCAN TEKSTİL — DENİZLİ',
  en: 'ASLANCAN TEXTILE — DENIZLI',
  de: 'ASLANCAN TEXTIL — DENIZLI',
  bg: 'АСЛАНДЖАН ТЕКСТИЛ — ДЕНИЗЛИ',
};

const FOOTER_ADDR: LocalizedText = {
  tr: 'Merkezefendi / Akçeşme 2612 Sokak No: 28/2 Aslancan Tekstil • Denizli',
  en: 'Merkezefendi / Akcesme 2612 St. No: 28/2 Aslancan Textile • Denizli',
  de: 'Merkezefendi / Akcesme 2612 Str. Nr. 28/2 Aslancan Textil • Denizli',
  bg: 'Меркезефенди / кв. Акчешме, ул. 2612 № 28/2 Асланджан Текстил • Денизли',
};

const FOOTER_CONTACT_LABEL: LocalizedText = {
  tr: 'Yetkili:',
  en: 'Contact:',
  de: 'Ansprechpartner:',
  bg: 'Лице за контакт:',
};

const FOOTER_HOURS: LocalizedText = {
  tr: 'Çalışma Saatleri: 08:30 – 18:00 • Türkiye Geneli 81 İlde Teslimat & Ambar Gönderimi',
  en: 'Working Hours: 08:30 – 18:00 • Nationwide Delivery Across All 81 Provinces',
  de: 'Öffnungszeiten: 08:30 – 18:00 Uhr • Lieferung in alle 81 Provinzen & Export',
  bg: 'Работно време: 08:30 – 18:00 ч. • Доставка във всички 81 области',
};

const FOOTER_RIGHTS: LocalizedText = {
  tr: 'Aslancan Tekstil Denizli. Tüm hakları saklıdır.',
  en: 'Aslancan Textile Denizli. All rights reserved.',
  de: 'Aslancan Textil Denizli. Alle Rechte vorbehalten.',
  bg: 'Асланджан Текстил Денизли. Всички права запазени.',
};

const SEO_KEYWORDS_LINE: LocalizedText = {
  tr: 'Denizli Merkezefendi Akçeşme merkez depomuzdan mağazalara, işletmelere, spor salonlarına, yurtlara ve otellere 1. 2. 3. kalite toptan ve perakende havlu, ev havlusu, otel havlusu, yetişkin ve çocuk bornozu, nevresim takımı, banyo paspası, sıvı geçirmez alez ve kiloluk stok havlu tedariği.',
  en: 'Direct wholesale and retail supply from our Denizli Akcesme central warehouse: 1st, 2nd, and 3rd quality towels, home & hotel towels, gym/salon towels, adult & kids bathrobes, duvet cover sets, bath mats, waterproof mattress protectors, and per-kg stock towels.',
  de: 'Direktlieferung ab unserem Lager in Denizli: Handtücher, Hotel- & Sporthandtücher, Bademäntel für Erwachsene & Kinder, Bettwäsche-Sets, Badematten, wasserdichte Matratzenschoner und Lagerhandtücher pro Kg in 1., 2. & 3. Qualität.',
  bg: 'Директна доставка от склада ни в Денизли: хавлиени, хотелски и спортни кърпи, халати за възрастни и деца, спални комплекти, постелки за баня, непромокаеми протектори и стокови кърпи на килограм в 1-во, 2-ро и 3-то качество.',
};

const COL_1_TITLE: LocalizedText = {
  tr: '01 • HAVLU & BORNOZ GRUPLARI',
  en: '01 • TOWELS & BATHROBES',
  de: '01 • HANDTÜCHER & BADEMÄNTEL',
  bg: '01 • КЪРПИ И ХАЛАТИ',
};

const COL_2_TITLE: LocalizedText = {
  tr: '02 • EV TEKSTİLİ & ÖZEL SEKTÖRLER',
  en: '02 • HOME TEXTILE & SPECIALTY',
  de: '02 • HEIMTEXTILIEN & GEWERBE',
  bg: '02 • ДОМАШЕН ТЕКСТИЛ И БИЗНЕС',
};

const COL_3_TITLE: LocalizedText = {
  tr: '03 • DENİZLİ ALIM & FİYAT REHBERLERİ',
  en: '03 • DENIZLI BUYING & PRICE GUIDES',
  de: '03 • DENIZLI EINKAUFS- & PREISRATGEBER',
  bg: '03 • РЪКОВОДСТВА И ЦЕНИ ДЕНИЗЛИ',
};

const TAG_1: LocalizedText = {
  tr: '1. 2. 3. KALİTE ÜRÜNLER',
  en: '1ST, 2ND, 3RD QUALITY',
  de: '1., 2. & 3. QUALITÄT',
  bg: '1, 2, 3 КАЧЕСТВО',
};

const TAG_2: LocalizedText = {
  tr: 'TOPTAN & PERAKENDE',
  en: 'WHOLESALE & RETAIL',
  de: 'GROSS- & EINZELHANDEL',
  bg: 'НА ЕДРО И ДРЕБНО',
};

const TAG_3: LocalizedText = {
  tr: '81 İLDE TESLİMAT',
  en: '81-PROVINCE DELIVERY',
  de: 'VERSAND IN 81 PROVINZEN',
  bg: 'ДОСТАВКА В 81 ОБЛАСТИ',
};

const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-12 pb-24 sm:pb-12 border-t border-[#C5A47E]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3.5">
            <AslancanLogo className="w-10 h-10 shrink-0" />
            <div>
              <span className="block text-white font-bold text-sm tracking-tight">
                {FOOTER_BRAND[lang]}
              </span>
              <span className="block text-xs text-zinc-400">{FOOTER_ADDR[lang]}</span>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-zinc-300 space-y-1 md:text-right">
            <p>
              {FOOTER_CONTACT_LABEL[lang]} Yusuf Aslancan •{' '}
              <a href="tel:+905358235885" className="text-white hover:text-[#D4AF7A] transition-colors">
                0535 823 58 85
              </a>{' '}
              •{' '}
              <a
                href="mailto:yaslancan027@gmail.com"
                className="hover:text-[#D4AF7A] transition-colors"
              >
                yaslancan027@gmail.com
              </a>
            </p>
            <p className="text-zinc-400">{FOOTER_HOURS[lang]}</p>
          </div>
        </div>

        {/* Categorized Editorial Catalog & Guide Index */}
        <div className="py-8 border-b border-white/10 space-y-6">
          <p className="text-xs text-zinc-400 leading-relaxed max-w-4xl">
            {SEO_KEYWORDS_LINE[lang]}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
            <nav aria-label="Havlu ve Bornoz Grupları" className="space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4AF7A] border-b border-white/10 pb-2">
                {COL_1_TITLE[lang]}
              </h3>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li>
                  <a href="/denizli-toptan-havlu.html" className="hover:text-[#E5C99B] transition-colors">
                    Denizli Toptan Havlu (1. 2. 3. Kalite)
                  </a>
                </li>
                <li>
                  <a href="/denizli-ev-havlusu-toptan.html" className="hover:text-[#E5C99B] transition-colors">
                    Denizli Ev Havlusu Toptan &amp; Çeyizlik
                  </a>
                </li>
                <li>
                  <a href="/denizli-otel-havlusu.html" className="hover:text-[#E5C99B] transition-colors">
                    Denizli Otel Havlusu (20/2 Ring &amp; 16/1)
                  </a>
                </li>
                <li>
                  <a href="/denizli-toptan-bornoz.html" className="hover:text-[#E5C99B] transition-colors">
                    Denizli Toptan Bornoz (Yetişkin S–XXL)
                  </a>
                </li>
                <li>
                  <a href="/denizli-cocuk-bornozu-toptan.html" className="hover:text-[#E5C99B] transition-colors">
                    Toptan Çocuk Bornozu (2–14 Yaş)
                  </a>
                </li>
                <li>
                  <a href="/denizli-kiloluk-stok-havlu.html" className="hover:text-[#E5C99B] transition-colors">
                    İhracat Fazlası Kiloluk Stok Havlu
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Ev Tekstili ve Özel Sektör Ürünleri" className="space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4AF7A] border-b border-white/10 pb-2">
                {COL_2_TITLE[lang]}
              </h3>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li>
                  <a href="/denizli-nevresim-takimi-carsaf.html" className="hover:text-[#E5C99B] transition-colors">
                    Toptan Nevresim Takımı &amp; Lastikli Çarşaf
                  </a>
                </li>
                <li>
                  <a href="/denizli-sivi-gecirmez-alez-toptan.html" className="hover:text-[#E5C99B] transition-colors">
                    Sıvı Geçirmez Yatak Koruyucu Alez Toptan
                  </a>
                </li>
                <li>
                  <a href="/denizli-banyo-paspasi-sivi-gecirmez-alez.html" className="hover:text-[#E5C99B] transition-colors">
                    Ayak İzli Banyo Paspası &amp; Alez
                  </a>
                </li>
                <li>
                  <a href="/kuafor-berber-spor-salonu-havlusu.html" className="hover:text-[#E5C99B] transition-colors">
                    Spor Salonu, Kuaför &amp; Berber Havlusu
                  </a>
                </li>
                <li>
                  <a href="/denizli-hamam-spa-plaj-havlusu.html" className="hover:text-[#E5C99B] transition-colors">
                    Hamam, Spa, Masaj &amp; Plaj Havlusu
                  </a>
                </li>
                <li>
                  <a href="/denizli-ev-tekstili-masa-ortusu.html" className="hover:text-[#E5C99B] transition-colors">
                    Ev Tekstili, Çeyiz &amp; Masa Örtüsü
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Denizli Alım ve Fiyat Rehberleri" className="space-y-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4AF7A] border-b border-white/10 pb-2">
                {COL_3_TITLE[lang]}
              </h3>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li>
                  <a href="/denizli-tekstil-toptancilari.html" className="hover:text-[#E5C99B] transition-colors">
                    Denizli Tekstil Toptancıları (Akçeşme)
                  </a>
                </li>
                <li>
                  <a href="/denizli-toptan-havlu-fiyatlari-2026.html" className="hover:text-[#E5C99B] transition-colors">
                    2026 Denizli Toptan Havlu Fiyatları
                  </a>
                </li>
                <li>
                  <a href="/denizlide-ucuz-havlu-bornoz-nereden-alinir.html" className="hover:text-[#E5C99B] transition-colors">
                    Denizli’de Ucuz Havlu &amp; Bornoz Alımı
                  </a>
                </li>
                <li>
                  <a href="/denizli-ceyiz-toptancilari.html" className="hover:text-[#E5C99B] transition-colors">
                    Denizli Çeyiz Toptancıları
                  </a>
                </li>
                <li>
                  <a href="/50x90-70x140-havlu-gsm-rehberi.html" className="hover:text-[#E5C99B] transition-colors">
                    50x90 &amp; 70x140 Havlu GSM Rehberi
                  </a>
                </li>
                <li>
                  <a href="/antalya-mugla-izmir-otel-tekstili.html" className="hover:text-[#E5C99B] transition-colors">
                    Antalya, Muğla &amp; İzmir Otel Tekstili
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>
            © {new Date().getFullYear()} {FOOTER_RIGHTS[lang]}
          </p>
          <div className="flex items-center gap-3 text-[11px] font-semibold text-zinc-400">
            <span>{TAG_1[lang]}</span>
            <span>•</span>
            <span>{TAG_2[lang]}</span>
            <span>•</span>
            <span>{TAG_3[lang]}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
