// Effets au scroll uniquement (aucun effet au pointeur). Chaque effet est autonome et ne fait rien si ses éléments sont absents.
import { initBackdrop } from './backdrop';
import { initReveal } from './reveal';
import { initCloud } from './cloud';
import { initHand } from './hand';

export function initMotion() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  initBackdrop(reduce);
  initReveal(reduce);
  initCloud(reduce);
  initHand(reduce);
}
