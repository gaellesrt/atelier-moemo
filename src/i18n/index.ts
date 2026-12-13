// Point d'entrée des textes : une langue -> ses textes.
import { fr, type UI } from './fr';
import { en } from './en';

export type Lang = 'fr' | 'en';
export type { UI };

export const ui: Record<Lang, UI> = { fr, en };
