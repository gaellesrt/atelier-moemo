// Approche : pictos calligraphiés dessinés au fil du scroll, avec une plume qui suit le trait.
// Sur grand écran, le bloc est épinglé (sticky) le temps du dessin.
// Les temps sont en « ms de dessin » : une échelle abstraite, ramenée à la progression du scroll.
import { clamp, cosEase, $$ } from './utils';
import { BP_WIDE } from '../../config/breakpoints';

/** Pause entre deux traits d'une même étape, et entre deux étapes. */
const GAP_STROKE = 90;
const GAP_STEP = 260;
/** Durée par défaut d'un trait sans durée lisible. */
const DEFAULT_DURATION = 400;
/** Hauteur de défilement ajoutée pendant l'épinglage. */
const PIN_SPACE = '140vh';
/** Marge minimale entre le bloc épinglé et le haut / bas de l'écran (px). */
const PIN_MARGIN = 140;
const PIN_MIN_TOP = 64;
/** Pas du papier à points (px), voir styles/components/dots.css. */
const DOT_GRID = 16;
/** Taille de la plume (px), voir styles/sections/approach.css. */
const PEN_RADIUS = 6;
/** Lissage : part de l'écart rattrapée à chaque image. */
const FOLLOW = 0.06;

/** Un élément animé entre start et end (en ms de dessin). */
type Segment =
  | { kind: 'path'; el: SVGPathElement; start: number; end: number; length: number }
  | { kind: 'grow'; el: SVGGElement; start: number; end: number }
  | { kind: 'fade'; el: HTMLElement; start: number; end: number };

export function initHand(reduce: boolean) {
  const box = document.querySelector<HTMLElement>('[data-handbox]');
  const pen = box?.querySelector<HTMLElement>('[data-pen]');
  if (!box || !pen) return;
  const pin = box.closest<HTMLElement>('[data-pin]');
  const space = document.querySelector<HTMLElement>('[data-pin-space]');
  const anchor = document.querySelector<HTMLElement>('[data-hand-anchor]');
  const steps = $$<HTMLElement>('[data-step]', box);

  // 1. Chronologie : chaque trait à la suite, le libellé de l'étape apparaît pendant le dessin.
  const timeline: Segment[] = [];
  let cursor = 0;
  for (const step of steps) {
    const stepStart = cursor;
    for (const el of $$<SVGElement>('[data-hand],[data-hand-grow]', step)) {
      const isPath = el.hasAttribute('data-hand');
      const duration = Number(el.getAttribute(isPath ? 'data-hand' : 'data-hand-grow')) || DEFAULT_DURATION;
      if (isPath) {
        const path = el as SVGPathElement;
        path.style.strokeDasharray = '1';
        path.style.strokeDashoffset = '1';
        timeline.push({ kind: 'path', el: path, start: cursor, end: cursor + duration, length: path.getTotalLength() });
      } else {
        const shape = el as SVGGElement;
        shape.style.transformBox = 'fill-box';
        shape.style.transformOrigin = 'center';
        shape.style.transform = 'scale(0)';
        timeline.push({ kind: 'grow', el: shape, start: cursor, end: cursor + duration });
      }
      cursor += duration + GAP_STROKE;
    }
    const stepEnd = cursor;
    const label = step.querySelector<HTMLElement>('[data-step-label]');
    if (label) {
      label.style.opacity = '0';
      label.style.transform = 'translateY(8px)';
      const fadeStart = stepStart + (stepEnd - stepStart) * 0.25;
      timeline.push({
        kind: 'fade',
        el: label,
        start: fadeStart,
        end: fadeStart + Math.max(400, (stepEnd - stepStart) * 0.6),
      });
    }
    cursor += GAP_STEP;
  }
  const totalDuration = cursor;
  const lastPath = [...timeline].reverse().find((s) => s.kind === 'path');

  // 2. Mise en page : papier à points calé sur le premier picto, épinglage si l'écran le permet.
  const alignDots = () => {
    const firstPic = steps[0]?.querySelector<HTMLElement>('[data-step-pic]');
    if (!firstPic) return;
    const x = (((firstPic.offsetLeft + firstPic.offsetWidth / 2 - DOT_GRID / 2) % DOT_GRID) + DOT_GRID) % DOT_GRID;
    box.style.backgroundPosition = `${x.toFixed(1)}px -${DOT_GRID / 2}px`;
  };

  let pinned = false,
    anchorOffset = 0,
    stickyTop = 0,
    pinOffset = 0;
  const fitPin = () => {
    if (!pin || !space) return;
    pin.style.position = 'relative';
    pin.style.top = '';
    space.style.height = '0px';
    const sectionTop = pin.parentElement!.getBoundingClientRect().top;
    anchorOffset = (anchor || box).getBoundingClientRect().top - sectionTop;
    pinOffset = pin.getBoundingClientRect().top - sectionTop;
    pinned = window.innerWidth >= BP_WIDE && pin.offsetHeight + PIN_MARGIN < window.innerHeight && !reduce;
    if (pinned) {
      stickyTop = Math.max(PIN_MIN_TOP, (window.innerHeight - pin.offsetHeight) / 2);
      pin.style.position = 'sticky';
      pin.style.top = `${stickyTop}px`;
      space.style.height = PIN_SPACE;
    }
  };

  // 3. Rendu d'un instant du dessin, et position de la plume sur le trait en cours.
  let penX = 0,
    penY = 0;
  const render = (time: number) => {
    let active: { segment: Segment; eased: number } | null = null;
    for (const segment of timeline) {
      const progress = clamp((time - segment.start) / (segment.end - segment.start));
      const eased = cosEase(progress);
      if (segment.kind === 'path') {
        segment.el.style.strokeDashoffset = String(1 - eased);
        segment.el.style.opacity = progress > 0 ? '1' : '0';
      } else if (segment.kind === 'grow') {
        segment.el.style.transform = `scale(${eased.toFixed(3)})`;
      } else {
        segment.el.style.opacity = eased.toFixed(3);
        segment.el.style.transform = `translateY(${((1 - eased) * 8).toFixed(2)}px)`;
      }
      if (segment.kind !== 'fade' && time >= segment.start && time < segment.end) active = { segment, eased };
    }
    // Dessin terminé : la plume reste au bout du dernier trait.
    if (!active && lastPath && time >= lastPath.end) active = { segment: lastPath, eased: 1 };
    const boxRect = box.getBoundingClientRect();
    if (active) {
      const { segment, eased } = active;
      if (segment.kind === 'path') {
        const toScreen = segment.el.ownerSVGElement?.getScreenCTM();
        const point = segment.el.getPointAtLength(segment.length * eased);
        if (toScreen) {
          const onScreen = new DOMPoint(point.x, point.y).matrixTransform(toScreen);
          penX = onScreen.x - boxRect.left;
          penY = onScreen.y - boxRect.top;
        }
      } else {
        const r = segment.el.getBoundingClientRect();
        penX = r.left + r.width / 2 - boxRect.left;
        penY = r.top + r.height / 2 - boxRect.top;
      }
    }
    pen.style.transform = `translate(${(penX - PEN_RADIUS).toFixed(1)}px,${(penY - PEN_RADIUS).toFixed(1)}px)`;
    pen.style.opacity = time > 1 ? '1' : '0';
  };

  // 4. Correspondance scroll → temps de dessin.
  // Démarre quand la phrase d'ancrage (« Pas comme un cadre théorique ») arrive à mi-écran,
  // se termine juste avant la fin de l'épinglage. Le haut de la section évolue linéairement avec le scroll (elle n'est pas sticky).
  const scrollToTime = () => {
    const vh = window.innerHeight;
    if (pinned && pin && space) {
      const sectionTop = pin.parentElement!.getBoundingClientRect().top;
      const startTop = vh * 0.5 - anchorOffset;
      const endTop = stickyTop - pinOffset - space.offsetHeight * 0.85;
      return clamp((startTop - sectionTop) / Math.max(1, startTop - endTop)) * totalDuration;
    }
    const anchorTop = (anchor || box).getBoundingClientRect().top;
    return clamp((vh * 0.5 - anchorTop) / (vh * 0.6)) * totalDuration;
  };

  const relayout = () => {
    fitPin();
    alignDots();
  };
  relayout();
  window.addEventListener('resize', relayout);
  // Les polices changent la hauteur des blocs : on recalcule une fois qu'elles sont chargées.
  document.fonts?.ready.then(relayout);

  if (reduce) {
    render(totalDuration);
    return;
  }

  // 5. Boucle d'animation : tourne seulement quand la section est proche de l'écran,
  // et s'arrête dès que le dessin a rattrapé le scroll.
  let current = -1,
    near = false,
    running = false;
  const tick = () => {
    const goal = scrollToTime();
    const next = current < 0 ? goal : current + (goal - current) * FOLLOW;
    const moving = Math.abs(next - current) > 0.3;
    if (moving) {
      current = Math.abs(goal - next) < 0.5 ? goal : next;
      render(current);
    }
    running = near && moving;
    if (running) requestAnimationFrame(tick);
  };
  const wake = () => {
    if (near && !running) {
      running = true;
      requestAnimationFrame(tick);
    }
  };
  new IntersectionObserver(
    (entries) => {
      near = entries.some((e) => e.isIntersecting);
      wake();
    },
    { rootMargin: '50% 0px' },
  ).observe(pin?.parentElement || box);
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', wake);
  wake();
}
