// Fond : halos qui convergent au fil du scroll, passage au noir sur la partie sombre, barre de progression.
import { clamp, smooth, mix, $$ } from './utils';

const CREAM = [255, 252, 248];
const DARK = [14, 14, 18];

export function initBackdrop(reduce: boolean) {
  const canvas = document.querySelector<HTMLElement>('[data-canvas]');
  const darkStart = document.querySelector<HTMLElement>('[data-dark-start]');
  const halos = $$<HTMLElement>('[data-g]').map((el) => ({ el, v: el.dataset.g!.split(',').map(Number) }));
  const bar = document.createElement('div');
  bar.className = 'progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  const paint = () => {
    const se = document.scrollingElement || document.documentElement;
    const max = se.scrollHeight - se.clientHeight;
    const vh = window.innerHeight, vw = window.innerWidth;
    const p = max > 0 ? clamp(se.scrollTop / max) : 0;
    const e = smooth(p);
    const w = reduce ? 0 : 1;
    for (const { el, v } of halos) {
      const x = (v[0] + (v[2] - v[0]) * e + w * 7 * Math.sin(p * 9.4 + v[4])) * vw / 100;
      const y = (v[1] + (v[3] - v[1]) * e + w * 6 * Math.cos(p * 8.2 + v[4])) * vh / 100;
      el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(0.8 + 0.45 * e).toFixed(3)})`;
      el.style.opacity = (0.22 + 0.78 * Math.pow(p, 1.3)).toFixed(3);
    }
    if (darkStart && canvas) {
      const t = darkStart.getBoundingClientRect().top;
      const d = clamp((vh * 0.5 - t) / (vh * 0.36));
      canvas.style.background = `rgb(${mix(CREAM, DARK, d).join(',')})`;
    }
    bar.style.transform = `scaleX(${(max > 0 ? se.scrollTop / max : 0).toFixed(4)})`;
  };
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; paint(); });
  };
  paint();
  // Le canvas gère maintenant le fond sombre : la partie noire peut redevenir transparente (voir global.css).
  if (canvas && darkStart) document.documentElement.classList.add('motion-ready');
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}
