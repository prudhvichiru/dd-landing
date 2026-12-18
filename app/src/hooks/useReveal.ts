import { useEffect, useRef } from 'react';

/** Attaches an IntersectionObserver to the ref so it fades in on view.
 *  Also staggers siblings via transition-delay. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('in');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const target = e.target as HTMLElement;
          const parent = target.parentElement;
          if (parent) {
            const siblings = [...parent.children].filter((c) =>
              (c as HTMLElement).classList.contains('reveal')
            );
            const idx = siblings.indexOf(target);
            if (idx > 0) target.style.transitionDelay = `${idx * 60}ms`;
          }
          target.classList.add('in');
          io.unobserve(target);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
