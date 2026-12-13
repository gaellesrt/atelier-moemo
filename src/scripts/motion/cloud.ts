// Nuage de mots : les mots apparaissent un à un quand le nuage entre dans l'écran.
import { $$, show, hasIO } from './utils';

export function initCloud(reduce: boolean) {
  const cloud = document.querySelector<HTMLElement>('[data-cloud]');
  if (cloud) {
    const words = $$<HTMLElement>('[data-word]', cloud);
    if (reduce || !hasIO()) words.forEach(show);
    else {
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        words.forEach((w, i) => setTimeout(() => show(w), 300 + i * 140));
        io.disconnect();
      }, { threshold: 0.2 });
      io.observe(cloud);
    }
  }
}
