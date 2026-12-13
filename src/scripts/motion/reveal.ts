// Apparition des éléments [data-reveal] à leur entrée dans l'écran, en cascade.
import { $$, show } from './utils';

export function initReveal(reduce: boolean) {
  const reveals = $$<HTMLElement>('[data-reveal]');
  if (reduce) reveals.forEach(show);
  else {
    const io = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${i++ * 90}ms`;
          show(el);
          el.addEventListener(
            'transitionend',
            () => {
              el.style.transitionDelay = '';
            },
            { once: true },
          );
          io.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    reveals.forEach((el) => io.observe(el));
    // Filet de sécurité : tout ce qui est déjà à l'écran apparaît.
    setTimeout(
      () =>
        reveals.forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight) show(el);
        }),
      2500,
    );
  }
}
