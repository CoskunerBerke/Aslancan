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
  tr: 'Denizli Merkezefendi Akçeşme merkez depomuzdan mağazalara, işletmelere, yurtlara ve otellere 1. 2. 3. kalite toptan ve perakende havlu, otel havlusu, yetişkin ve çocuk bornoz, nevresim takımı, banyo paspası, sıvı geçirmez alez ve kiloluk stok havlu tedariği.',
  en: 'Direct wholesale and retail supply from our Denizli Akcesme central warehouse: 1st, 2nd, and 3rd quality towels, hotel towels, adult & kids bathrobes, duvet cover sets, bath mats, waterproof mattress protectors, and per-kg stock towels.',
  de: 'Direktlieferung ab unserem Lager in Denizli: Handtücher, Hotelhandtücher, Bademäntel, Bettwäsche-Sets, Badematten, wasserdichte Matratzenschoner und Lagerhandtücher pro Kg in 1., 2. & 3. Qualität.',
  bg: 'Директна доставка от склада ни в Денизли: хавлиени кърпи, хотелски кърпи, халати, спални комплекти, постелки за баня, непромокаеми протектори и стокови кърпи на килограм в 1-во, 2-ро и 3-то качество.',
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
    <footer className="bg-zinc-950 text-zinc-400 py-12 pb-24 sm:pb-12 border-t border-white/10">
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
              {FOOTER_CONTACT_LABEL[lang]} Yusuf Aslancan • Tel: 0535 823 58 85 •
              yaslancan027@gmail.com
            </p>
            <p className="text-zinc-400">{FOOTER_HOURS[lang]}</p>
          </div>
        </div>

        {/* Architectural SEO Product & Quality Index + Crawlable Subpage Links */}
        <div className="py-5 border-b border-white/10 text-[11px] sm:text-xs text-zinc-400 leading-relaxed space-y-3">
          <p>{SEO_KEYWORDS_LINE[lang]}</p>
          <nav
            aria-label="Denizli Toptan Tekstil Ürün Sayfaları"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-zinc-300 font-medium"
          >
            <a
              href="/denizli-toptan-havlu.html"
              className="hover:text-[#D4AF7A] transition-colors underline decoration-[#D4AF7A]/40 underline-offset-4"
            >
              01. Denizli Toptan Havlu (1. 2. 3. Kalite)
            </a>
            <a
              href="/denizli-otel-havlusu.html"
              className="hover:text-[#D4AF7A] transition-colors underline decoration-[#D4AF7A]/40 underline-offset-4"
            >
              02. Denizli Otel Havlusu (20/2 Ring)
            </a>
            <a
              href="/denizli-toptan-bornoz.html"
              className="hover:text-[#D4AF7A] transition-colors underline decoration-[#D4AF7A]/40 underline-offset-4"
            >
              03. Denizli Toptan Bornoz (Yetişkin & Çocuk)
            </a>
            <a
              href="/denizli-nevresim-takimi-carsaf.html"
              className="hover:text-[#D4AF7A] transition-colors underline decoration-[#D4AF7A]/40 underline-offset-4"
            >
              04. Toptan Nevresim Takımı & Lastikli Çarşaf
            </a>
            <a
              href="/denizli-banyo-paspasi-sivi-gecirmez-alez.html"
              className="hover:text-[#D4AF7A] transition-colors underline decoration-[#D4AF7A]/40 underline-offset-4"
            >
              05. Ayak İzli Banyo Paspası & Sıvı Geçirmez Alez
            </a>
            <a
              href="/denizli-kiloluk-stok-havlu.html"
              className="hover:text-[#D4AF7A] transition-colors underline decoration-[#D4AF7A]/40 underline-offset-4"
            >
              06. İhracat Fazlası Kiloluk Stok Havlu
            </a>
            <a
              href="/denizli-ev-tekstili-masa-ortusu.html"
              className="hover:text-[#D4AF7A] transition-colors underline decoration-[#D4AF7A]/40 underline-offset-4"
            >
              07. Ev Tekstili & Masa Örtüsü
            </a>
          </nav>

          <nav
            aria-label="Denizli Alım ve Teknik Rehberler"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 border-t border-white/10 text-[11px] text-zinc-400"
          >
            <span className="text-[#D4AF7A] font-semibold uppercase tracking-wider">Rehberler:</span>
            <a
              href="/denizlide-ucuz-havlu-bornoz-nereden-alinir.html"
              className="hover:text-white transition-colors"
            >
              Denizli’de Ucuz Havlu & Bornoz Nereden Alınır?
            </a>
            <a href="/denizli-ceyiz-toptancilari.html" className="hover:text-white transition-colors">
              Denizli Çeyiz Toptancıları
            </a>
            <a
              href="/50x90-70x140-havlu-gsm-rehberi.html"
              className="hover:text-white transition-colors"
            >
              50x90 & 70x140 Havlu GSM Rehberi
            </a>
            <a
              href="/kuafor-berber-spor-salonu-havlusu.html"
              className="hover:text-white transition-colors"
            >
              Kuaför, Berber & Spor Salonu Havlusu
            </a>
            <a
              href="/antalya-mugla-izmir-otel-tekstili.html"
              className="hover:text-white transition-colors"
            >
              Antalya, Muğla & İzmir Otel Tekstili
            </a>
          </nav>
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
