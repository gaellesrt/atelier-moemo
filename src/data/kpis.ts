// Chiffres affichés sur le site, avec leur source. Les libellés traduits sont dans i18n.
import { LINKS } from '../config/links';

export interface KpiData {
  num?: string;
  src?: string;
  srcHref?: string;
  tag?: string;
}

export const KPIS = {
  /** Quand le format du nombre dépend de la langue (« 45 % » / « 45% », « 2 500 » / « 2,500 »), le chiffre est dans i18n. */
  dataQuality: { src: 'Precisely · 2025', srcHref: LINKS.precisely },
  governedFlows: { num: '400 → 35', src: 'Decathlon' },
  trainedPeople: { num: '40+', src: 'Decathlon' },
  newsletterReaders: { tag: 'Newsletter' },
} satisfies Record<string, KpiData>;
