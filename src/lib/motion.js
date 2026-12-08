import { useEffect, useState } from 'react';

// Motion for the home page. The built page (what the server sends) always shows the
// finished picture: every price already struck through, every line drawn. The scripts
// only add movement on top, so a visitor with scripts off, a slow phone, or a device set
// to reduce motion still gets the whole page.

const QUERY = '(prefers-reduced-motion: reduce)';

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.(QUERY).matches;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const list = window.matchMedia?.(QUERY);
    if (!list) return undefined;
    setReduced(list.matches);
    const change = () => setReduced(list.matches);
    list.addEventListener('change', change);
    return () => list.removeEventListener('change', change);
  }, []);
  return reduced;
}

// True while the element is on screen.
export function useOnScreen(ref, threshold = 0.2) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') { setOn(true); return undefined; }
    const watch = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting), { threshold });
    watch.observe(el);
    return () => watch.disconnect();
  }, [ref, threshold]);
  return on;
}

// How far through its scroll moment an element is, from 0 to 1. Each takes the element's
// box and the screen height.
const clamp01 = (v) => Math.min(1, Math.max(0, v));

// 0 while the top of the element is below `from` (a share of the screen height from the
// top), 1 once it has risen to `to`.
export const rising = (from = 0.9, to = 0.4) => (box, vh) => (from * vh - box.top) / ((from - to) * vh);

// 0 at the top of the page, 1 once the element has scrolled fully off the top.
export const leaving = (box) => -box.top / box.height;

// For a tall section whose inside stays pinned to the screen: 0 when it arrives at the
// top, 1 just before it lets go. The pin only exists on a wide, tall enough screen (the
// same test as the CSS); elsewhere it falls back to rising.
const PIN_QUERY = '(min-width: 1000px) and (min-height: 640px)';
export const pinned = (box, vh) => {
  if (!window.matchMedia(PIN_QUERY).matches || box.height < vh * 1.4) return rising(0.8, 0.05)(box, vh);
  return -box.top / ((box.height - vh) * 0.9);
};

// While the element is near the screen, writes its progress to the CSS variable `--p`
// (0 to 1) once a frame at most, without re-rendering React. The CSS gives --p a default
// that is the finished picture, and with reduced motion this never writes it.
export function useScrollVar(ref, measure, name = '--p') {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return undefined;
    let frame = 0;
    let near = false;
    const update = () => {
      frame = 0;
      const value = clamp01(measure(el.getBoundingClientRect(), window.innerHeight));
      el.style.setProperty(name, value.toFixed(4));
    };
    const schedule = () => { if (near && !frame) frame = requestAnimationFrame(update); };
    const watch = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near) schedule();
    }, { rootMargin: '30% 0px 30% 0px' });
    watch.observe(el);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      watch.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
      el.style.removeProperty(name);
    };
  }, [ref, measure, name]);
}

// Anything marked data-reveal gets data-in the first time it comes into view. Nothing is
// hidden until this runs: only once it adds the `mo` class to <html> may the CSS hold back
// what is still below the fold, and anything already on screen at that moment is marked
// first so it never blinks out. With reduced motion everything is marked at once.
export function useRevealOnScroll() {
  useEffect(() => {
    const items = [...document.querySelectorAll('[data-reveal]:not([data-in])')];
    const show = (el) => el.setAttribute('data-in', '');
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      items.forEach(show);
      return undefined;
    }
    for (const el of items) if (el.getBoundingClientRect().top < window.innerHeight * 0.92) show(el);
    document.documentElement.classList.add('mo');
    const watch = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target);
        watch.unobserve(entry.target);
      }
    }, { threshold: 0.6 });
    items.filter((el) => !el.hasAttribute('data-in')).forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, []);
}
