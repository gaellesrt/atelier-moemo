// Nuage de mots : les mots apparaissent un à un quand le nuage entre dans l'écran.
import { $$, show } from './utils';

export function initCloud(reduce: boolean) {
  const cloud = document.querySelector<HTMLElement>('[data-cloud]');
  if (!cloud) return;
  const words = $$<HTMLElement>('[data-word]', cloud);
  if (reduce) {
    words.forEach(show);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      words.forEach((word, i) => setTimeout(() => show(word), 300 + i * 140));
      io.disconnect();
    },
    { threshold: 0.2 },
  );
  io.observe(cloud);
}
