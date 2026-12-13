// Fond : halos qui convergent au fil du scroll, passage au noir sur la partie sombre, barre de progression.
import { clamp, smooth, mix, $$ } from './utils';

/** Lit un token couleur hexadécimal (#RRGGBB) de styles/tokens.css en [r, g, b]. */
const tokenRgb = (name: string) => {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim().replace('#', '');
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
};

const pair = (s: string | undefined) => (s || '0,0').split(',').map(Number) as [number, number];

export function initBackdrop(reduce: boolean) {
  const canvas = document.querySelector<HTMLElement>('[data-canvas]');
  const darkStart = document.querySelector<HTMLElement>('[data-dark-start]');
  const progressBar = document.querySelector<HTMLElement>('[data-progress]');
  const halos = $$<HTMLElement>('[data-halo]').map((el) => ({
    el,
    from: pair(el.dataset.from),
    to: pair(el.dataset.to),
    phase: Number(el.dataset.phase) || 0,
  }));
  const wobble = reduce ? 0 : 1;
  // Le fond passe de la crème au noir.
  const cream = tokenRgb('--cream');
  const dark = tokenRgb('--dark');

  const paint = () => {
    const se = document.scrollingElement || document.documentElement;
    const maxScroll = se.scrollHeight - se.clientHeight;
    const vh = window.innerHeight,
      vw = window.innerWidth;
    const progress = maxScroll > 0 ? clamp(se.scrollTop / maxScroll) : 0;
    const eased = smooth(progress);
    for (const { el, from, to, phase } of halos) {
      const x = ((from[0] + (to[0] - from[0]) * eased + wobble * 7 * Math.sin(progress * 9.4 + phase)) * vw) / 100;
      const y = ((from[1] + (to[1] - from[1]) * eased + wobble * 6 * Math.cos(progress * 8.2 + phase)) * vh) / 100;
      el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(0.8 + 0.45 * eased).toFixed(3)})`;
      el.style.opacity = (0.22 + 0.78 * Math.pow(progress, 1.3)).toFixed(3);
    }
    if (darkStart && canvas) {
      // Passage au noir quand le début de la partie sombre traverse le milieu de l'écran.
      const top = darkStart.getBoundingClientRect().top;
      const darkness = clamp((vh * 0.5 - top) / (vh * 0.36));
      canvas.style.background = `rgb(${mix(cream, dark, darkness).join(',')})`;
    }
    if (progressBar)
      progressBar.style.transform = `scaleX(${(maxScroll > 0 ? se.scrollTop / maxScroll : 0).toFixed(4)})`;
  };
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      paint();
    });
  };
  paint();
  // Le canvas gère maintenant le fond sombre : la partie noire peut redevenir transparente (voir styles/layout/dark-zone.css).
  if (canvas && darkStart) document.documentElement.classList.add('motion-ready');
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}
