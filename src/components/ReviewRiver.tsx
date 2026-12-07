import React from 'react';
import { Star, MessageCircle } from 'lucide-react';
import { reviewsList } from '../data/reviewsData';
import { Language, LocalizedText } from '../data/productsData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useMagnetic } from '../hooks/useKineticEffects';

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
  tr: '81 İlden Otel, Yurt ve Mağaza Yorumları',
  en: 'Reviews from Hotels, Dorms & Stores',
  de: 'Bewertungen von Hotels & Geschäften',
  bg: 'Отзиви от хотели и магазини',
};

const REVIEWS_CTA: LocalizedText = {
  tr: 'Bize Ulaşın • 0535 823 58 85',
  en: 'Contact Us • 0535 823 58 85',
  de: 'Kontakt • 0535 823 58 85',
  bg: 'Контакти • 0535 823 58 85',
};

const ReviewRiver: React.FC<ReviewRiverProps> = ({ lang }) => {
  const sectionRef = useScrollReveal<HTMLElement>();
  const { ref: ctaRef, magneticHandlers } = useMagnetic<HTMLAnchorElement>(0.22, 8);
  const repeatedReviews = [...reviewsList, ...reviewsList];

  return (
    <section
      ref={sectionRef}
      id="yorumlar"
      className="relative py-16 sm:py-24 bg-[#09090B] text-white overflow-hidden border-y border-[#C5A47E]/25"
    >
      {/* Zero-GPU-Blur Ambient Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[520px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(212, 175, 122, 0.13) 0%, rgba(212, 175, 122, 0.03) 45%, transparent 72%)',
        }}
      />

      <div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12"
        data-reveal=""
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="gold-rule-draw w-8 h-[1.5px] bg-[#D4AF7A] shrink-0" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gold-metallic">
                {REVIEWS_BADGE[lang]}
              </p>
            </div>
            <h2
              data-reveal="clip"
              className="font-luxury text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white"
            >
              {REVIEWS_TITLE[lang]}
            </h2>
          </div>
          <a
            ref={ctaRef}
            {...magneticHandlers}
            href="#iletisim"
            className="magnetic-btn luxury-shimmer inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-gold-metallic text-zinc-950 text-xs sm:text-sm font-bold self-start sm:self-auto whitespace-nowrap shrink-0 shadow-[0_12px_28px_rgba(212,175,122,0.24)]"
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
              className="relative w-[300px] sm:w-[385px] md:w-[420px] shrink-0 rounded-xl bg-zinc-900/85 border border-[#C5A47E]/25 p-6 sm:p-7 flex flex-col justify-between shadow-[0_18px_40px_rgba(0,0,0,0.4)] overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-6 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF7A]/70 to-transparent"
              />
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5 text-[#D4AF7A]" aria-label="5 / 5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF7A]" />
                      ))}
                    </div>
                    <span className="tabular-nums-editorial text-[11px] font-bold text-[#E5C99B]">
                      {review.rating}.0
                    </span>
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
