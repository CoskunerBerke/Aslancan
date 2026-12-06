import React from 'react';
import { Star, MessageCircle } from 'lucide-react';
import { reviewsList } from '../data/reviewsData';
import { Language, LocalizedText } from '../data/productsData';

interface ReviewRiverProps {
  lang: Language;
}

const REVIEWS_BADGE: LocalizedText = {
  tr: 'MÜŞTERİ & İŞLETME YORUMLARI',
  en: 'CLIENT & PARTNER REVIEWS',
  de: 'KUNDEN- & GESCHÄFTSBEWERTUNGEN',
  bg: 'ОТЗИВИ ОТ КЛИЕНТИ И ПАРТНЬОРИ',
};

const REVIEWS_TITLE: LocalizedText = {
  tr: 'Türkiye Genelinden Otel, Yurt ve Mağaza Yorumları',
  en: 'Reviews from Hotels, Dormitories, and Stores Nationwide',
  de: 'Bewertungen von Hotels, Wohnheimen und Geschäften',
  bg: 'Отзиви от хотели, общежития и магазини',
};

const REVIEWS_SUBTITLE: LocalizedText = {
  tr: 'Antalya • İstanbul • Ankara • İzmir • Muğla • Afyonkarahisar — 81 İle Düzenli Ambar & Kargo Teslimatı',
  en: 'Antalya • Istanbul • Ankara • Izmir • Mugla • Afyonkarahisar — Regular Delivery Across All 81 Provinces',
  de: 'Antalya • Istanbul • Ankara • Izmir • Mugla • Afyonkarahisar — Regelmäßiger Versand in alle 81 Provinzen',
  bg: 'Анталия • Истанбул • Анкара • Измир • Мугла • Афьонкарахисар — Редовни доставки в 81 области',
};

const REVIEWS_CTA: LocalizedText = {
  tr: 'Bize Ulaşın • 0535 823 58 85',
  en: 'Contact Us • 0535 823 58 85',
  de: 'Kontakt • 0535 823 58 85',
  bg: 'Контакти • 0535 823 58 85',
};

const ReviewRiver: React.FC<ReviewRiverProps> = ({ lang }) => {
  const repeatedReviews = [...reviewsList, ...reviewsList];

  return (
    <section
      id="yorumlar"
      className="relative py-16 sm:py-24 bg-[#09090B] text-white overflow-hidden border-y border-[#C5A47E]/25"
    >
      {/* Subtle Ambient Gold Glow */}
      <div className="pointer-events-none absolute top-0 left-1/3 w-[440px] h-[440px] rounded-full bg-[#D4AF7A]/10 blur-[130px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1.5px] bg-[#D4AF7A] shrink-0" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold-metallic">
                {REVIEWS_BADGE[lang]}
              </p>
            </div>
            <h2 className="font-luxury text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {REVIEWS_TITLE[lang]}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-3 tracking-wide">
              {REVIEWS_SUBTITLE[lang]}
            </p>
          </div>
          <a
            href="#iletisim"
            className="luxury-shimmer inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-gold-metallic text-zinc-950 text-xs sm:text-sm font-bold transition-all self-start sm:self-auto whitespace-nowrap shrink-0 shadow-[0_12px_28px_rgba(212,175,122,0.24)]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{REVIEWS_CTA[lang]}</span>
          </a>
        </div>
      </div>

      <div className="relative z-10 w-full overflow-hidden">
        {/* Cinematic Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#09090B] to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#09090B] to-transparent z-20"
        />

        <div className="flex gap-4 sm:gap-6 animate-river-continuous w-max px-4">
          {repeatedReviews.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              className="w-[300px] sm:w-[385px] md:w-[430px] shrink-0 rounded-xl bg-zinc-900/85 border border-[#C5A47E]/25 border-t-2 border-t-[#C5A47E]/55 p-6 sm:p-7 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,0,0,0.4)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-1 text-[#D4AF7A]" aria-label="5 / 5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF7A]" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-zinc-400 truncate">
                    {review.role[lang]}
                  </span>
                </div>
                <p className="text-zinc-100 text-sm sm:text-[15px] leading-relaxed mb-6 italic">
                  “{review.content[lang]}”
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                <span className="font-bold text-sm text-white shrink-0">{review.author}</span>
                <span className="text-[11px] sm:text-xs text-[#E5C99B] font-medium text-right truncate">
                  {review.productGroup[lang]}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewRiver;
