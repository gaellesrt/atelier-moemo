// Outils partagés par les effets au scroll.

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);
export const cosEase = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k);
export const mix = (a: number[], b: number[], t: number) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
export const $$ = <T extends Element = HTMLElement>(q: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T & Element>(q)) as T[];

/** Affiche un élément masqué au départ (voir `.js [data-reveal]` dans global.css). */
export const show = (el: HTMLElement) => el.classList.add('is-in');
export const hasIO = () => 'IntersectionObserver' in window;
