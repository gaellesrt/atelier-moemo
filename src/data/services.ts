// Structure du parcours Services : 3 étapes, de la plus légère à la plus engagée.
// Les textes de chaque carte sont dans i18n (path.s01 … path.s07), les étiquettes d'étape dans path.stages.
import { LINKS } from '../config/links';

/** Ressource en accès libre (lien externe), format animé en équipe, ou mission dans l'entreprise. */
export type ServiceCardRef =
  | { kind: 'resource'; key: 's01' | 's02'; href: string }
  | { kind: 'format'; key: 's03' | 's04' | 's05' }
  | { kind: 'mission'; key: 's06' | 's07' };

export interface ServiceStage {
  /** Niveau d'engagement, de 1 (léger) à 3 (fort). */
  level: 1 | 2 | 3;
  cards: ServiceCardRef[];
}

export const SERVICE_PATH: ServiceStage[] = [
  {
    level: 1,
    cards: [
      { kind: 'resource', key: 's01', href: LINKS.substack },
      { kind: 'resource', key: 's02', href: LINKS.youtube },
    ],
  },
  {
    level: 2,
    cards: [
      { kind: 'format', key: 's03' },
      { kind: 'format', key: 's04' },
      { kind: 'format', key: 's05' },
    ],
  },
  {
    level: 3,
    cards: [
      { kind: 'mission', key: 's06' },
      { kind: 'mission', key: 's07' },
    ],
  },
];
