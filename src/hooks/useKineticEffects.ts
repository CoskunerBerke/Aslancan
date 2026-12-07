import { useEffect, useRef, useCallback } from 'react';
import type React from 'react';

function supportsFinePointerAndMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return finePointer && !reducedMotion;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * 3D Perspective Tilt + Live Cursor-Tracking Champagne-Gold Spotlight.
 * Updates CSS custom properties directly on DOM node (zero React re-renders).
 */
export function useTiltSpotlight<T extends HTMLElement = HTMLDivElement>(maxTilt = 5) {
  const ref = useRef<T | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      const el = ref.current;
      if (!el || !supportsFinePointerAndMotion()) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = window.requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const px = clientX - rect.left;
        const py = clientY - rect.top;
        const nx = (px / rect.width) * 2 - 1; // -1..1
        const ny = (py / rect.height) * 2 - 1; // -1..1

        const rotateY = nx * maxTilt;
        const rotateX = -ny * maxTilt;

        el.classList.add('is-tilting');
        el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
        el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
        el.style.setProperty('--mx', `${px.toFixed(1)}px`);
        el.style.setProperty('--my', `${py.toFixed(1)}px`);
        el.style.setProperty('--spot-o', '1');
      });
    },
    [maxTilt]
  );

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    el.classList.remove('is-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--spot-o', '0');
  }, []);

  return {
    ref,
    tiltHandlers: {
      onMouseMove,
      onMouseLeave,
    },
  };
}

/**
 * Magnetic CTA button pull effect (pointer: fine & reduced-motion safe).
 */
export function useMagnetic<T extends HTMLElement = HTMLElement>(strength = 0.22, maxOffset = 9) {
  const ref = useRef<T | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      const el = ref.current;
      if (!el || !supportsFinePointerAndMotion()) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = window.requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = Math.max(-maxOffset, Math.min(maxOffset, (clientX - cx) * strength));
        const dy = Math.max(-maxOffset, Math.min(maxOffset, (clientY - cy) * strength));

        el.classList.add('is-magnetic-active');
        el.style.setProperty('--mag-x', `${dx.toFixed(2)}px`);
        el.style.setProperty('--mag-y', `${dy.toFixed(2)}px`);
      });
    },
    [strength, maxOffset]
  );

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    el.classList.remove('is-magnetic-active');
    el.style.setProperty('--mag-x', '0px');
    el.style.setProperty('--mag-y', '0px');
  }, []);

  return {
    ref,
    magneticHandlers: {
      onMouseMove,
      onMouseLeave,
    },
  };
}

/**
 * Scroll-scrubbed kinetic motion callback (60fps rAF, passive scroll, reduced-motion safe).
 * Receives normalized viewport progress (0 when entering bottom -> 1 when leaving top)
 * plus raw scrollY for hero parallax.
 */
export function useScrollScrub<T extends HTMLElement = HTMLElement>(
  onScrub: (el: T, progress: number, scrollY: number) => void
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined' || prefersReducedMotion()) return;

    let frameId = 0;

    const update = () => {
      frameId = 0;
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = vh + rect.height;
      const raw = total > 0 ? (vh - rect.top) / total : 0;
      const progress = Math.max(0, Math.min(1, raw));
      onScrub(node, progress, window.scrollY);
    };

    const schedule = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [onScrub]);

  return ref;
}
