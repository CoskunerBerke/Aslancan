import { useEffect, useRef } from 'react';

/**
 * Progressive below-fold scroll reveal ("scrolltide" motion, including clip-path headings).
 * - Never hides SSR/initial HTML from crawlers or no-JS environments.
 * - Immediately skips animation under `prefers-reduced-motion: reduce`.
 * - Only marks elements genuinely below the viewport fold as pending,
 *   and includes a passive scroll failsafe so fast jumps / hash anchors
 *   never leave a section stuck invisible.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>() {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const targets = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (targets.length === 0) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => {
        el.classList.remove('reveal-pending');
        el.classList.add('reveal-visible');
      });
      return;
    }

    const revealEl = (el: HTMLElement) => {
      el.classList.remove('reveal-pending');
      el.classList.add('reveal-visible');
    };

    const viewportThreshold = window.innerHeight * 0.96;
    const pending: HTMLElement[] = [];

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportThreshold) {
        revealEl(el);
      } else {
        el.classList.add('reveal-pending');
        pending.push(el);
      }
    });

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            const el = entry.target as HTMLElement;
            revealEl(el);
            observer.unobserve(el);
          }
        });
      },
      {
        rootMargin: '0px 0px -3% 0px',
        threshold: 0.02,
      }
    );

    pending.forEach((el) => observer.observe(el));

    // Passive scroll failsafe so hash navigation or rapid scrolling never leaves items hidden
    const handleScrollFailsafe = () => {
      const limit = window.innerHeight * 1.05;
      pending.forEach((el) => {
        if (el.classList.contains('reveal-pending')) {
          const rect = el.getBoundingClientRect();
          if (rect.top < limit) {
            revealEl(el);
            observer.unobserve(el);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScrollFailsafe, { passive: true });
    window.addEventListener('resize', handleScrollFailsafe, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollFailsafe);
      window.removeEventListener('resize', handleScrollFailsafe);
    };
  }, []);

  return containerRef;
}
