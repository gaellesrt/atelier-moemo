// Chiffres affichés sur le site, avec leur source. Les libellés traduits sont dans i18n.
import { LINKS } from '../config/links';

export interface KpiData {
  num?: string;
  src?: string;
  srcHref?: string;
  tag?: string;
}

export const KPIS = {
  /** Le chiffre lui-même est traduit (format « 45 % » / « 45% ») : voir i18n problem.kpi. */
  dataQuality: { src: 'Precisely · 2025', srcHref: LINKS.precisely },
  governedFlows: { num: '400 → 35', src: 'Decathlon' },
  trainedPeople: { num: '40+', src: 'Decathlon' },
  newsletterReaders: { num: '2 500', tag: 'Newsletter' },
} satisfies Record<string, KpiData>;
