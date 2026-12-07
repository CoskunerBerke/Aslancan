import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutWorkshop from './components/AboutWorkshop';
import Services from './components/Services';
import ReviewRiver from './components/ReviewRiver';
import WorkshopGallery from './components/WorkshopGallery';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileQuickBar from './components/MobileQuickBar';
import { Language, LocalizedText } from './data/productsData';

const PAGE_TITLES: LocalizedText = {
  tr: 'Denizli Toptan Ev Tekstili, Havlu & Bornoz | Aslancan',
  en: 'Denizli Wholesale Towels & Bathrobes | Aslancan Textile',
  de: 'Denizli Großhandel Handtücher & Bademäntel | Aslancan Textil',
  bg: 'Денизли Кърпи и Халати на Едро | Асланджан Текстил',
};

const FLOATING_CTA: LocalizedText = {
  tr: 'Hızlı Sipariş • 0535 823 58 85',
  en: 'Quick Order • 0535 823 58 85',
  de: 'Schnellkontakt • 0535 823 58 85',
  bg: 'Бърза поръчка • 0535 823 58 85',
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('tr');
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressTipRef = useRef<HTMLDivElement | null>(null);
  const floatingPillRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = PAGE_TITLES[lang];
  }, [lang]);

  useEffect(() => {
    let frameId = 0;

    const updateProgress = () => {
      frameId = 0;
      const bar = progressBarRef.current;
      const tip = progressTipRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${progress})`;
      if (tip) {
        tip.style.transform = `translate3d(${(progress - 1) * 100}%, 0, 0)`;
        tip.style.opacity = window.scrollY > 10 ? '1' : '0';
      }
    };

    const scheduleUpdate = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const handlePillMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = floatingPillRef.current;
    if (!el) return;
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const dx = Math.max(-7, Math.min(7, (relX - rect.width / 2) * 0.16));
    const dy = Math.max(-6, Math.min(6, (relY - rect.height / 2) * 0.24));
    el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    el.style.setProperty('--pmx', `${relX.toFixed(1)}px`);
    el.style.setProperty('--pmy', `${relY.toFixed(1)}px`);
    el.style.setProperty('--pspot', '1');
  };

  const handlePillLeave = () => {
    const el = floatingPillRef.current;
    if (!el) return;
    el.style.transform = 'translate3d(0, 0, 0)';
    el.style.setProperty('--pspot', '0');
  };

  const scrollToContact = () => {
    const el = document.getElementById('iletisim');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProductForContact = (productSummary: string) => {
    setSelectedProduct(productSummary);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 overflow-x-hidden">
      {/* Scrolltide Top Reading Progress Hairline + Glowing Gold Tip */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform"
          style={{
            transform: 'scaleX(0)',
            background:
              'linear-gradient(90deg, #9A743E 0%, #D4AF7A 58%, #FFF3D6 100%)',
            boxShadow: '0 0 10px rgba(212, 175, 122, 0.45)',
          }}
        />
        <div
          ref={progressTipRef}
          className="absolute inset-0 pointer-events-none will-change-transform transition-opacity duration-200"
          style={{ transform: 'translate3d(-100%, 0, 0)', opacity: 0 }}
        >
          <span
            className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-[4px] rounded-full"
            style={{
              background:
                'radial-gradient(circle at 80% 50%, #FFF9EC 0%, #F3E3C3 45%, rgba(212,175,122,0) 100%)',
              boxShadow:
                '0 0 12px 2px rgba(243, 227, 195, 0.85), 0 0 22px 3px rgba(212, 175, 122, 0.45)',
            }}
          />
        </div>
      </div>

      <Navbar lang={lang} onToggleLang={setLang} onGoToContact={scrollToContact} />
      <main>
        <Hero lang={lang} onGoToContact={scrollToContact} />
        <AboutWorkshop lang={lang} />
        <Services lang={lang} onSelectProductForContact={handleSelectProductForContact} />
        <ReviewRiver lang={lang} />
        <WorkshopGallery lang={lang} />
        <ContactSection lang={lang} selectedProduct={selectedProduct} />
      </main>
      <Footer lang={lang} />

      {/* Magnetic Desktop Floating Quick Order Pill (Bottom Right) */}
      <button
        ref={floatingPillRef}
        type="button"
        onClick={scrollToContact}
        onMouseMove={handlePillMove}
        onMouseLeave={handlePillLeave}
        style={
          {
            '--pmx': '50%',
            '--pmy': '50%',
            '--pspot': 0,
          } as React.CSSProperties
        }
        className="group hidden sm:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 pl-4 pr-3.5 py-3 rounded-full bg-[#09090B]/[0.92] backdrop-blur-xl text-[#F3E3C3] border border-[#C5A47E]/50 hover:border-[#D4AF7A] shadow-[0_18px_45px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(243,227,195,0.2)] transition-[transform,border-color,box-shadow] duration-200 ease-out text-xs font-semibold tracking-wide whitespace-nowrap overflow-hidden will-change-transform"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
          style={{
            opacity: 'var(--pspot)',
            background:
              'radial-gradient(120px circle at var(--pmx) var(--pmy), rgba(212, 175, 122, 0.24), transparent 70%)',
          }}
        />
        <MessageCircle className="relative w-4 h-4 text-[#D4AF7A] shrink-0" />
        <span className="relative tabular-nums">{FLOATING_CTA[lang]}</span>
        <span className="relative w-[1px] h-3.5 bg-[#C5A47E]/30 shrink-0" aria-hidden="true" />
        <span className="relative w-3.5 h-3.5 overflow-hidden shrink-0">
          <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF7A] transition-transform duration-300 group-hover:translate-x-4 group-hover:-translate-y-4" />
          <ArrowUpRight
            aria-hidden="true"
            className="w-3.5 h-3.5 text-[#FFF3D6] absolute inset-0 -translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
          />
        </span>
      </button>

      <MobileQuickBar lang={lang} onGoToContact={scrollToContact} />
    </div>
  );
};

export default App;
