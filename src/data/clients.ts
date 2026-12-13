// Références clients de la section Confiance. Les libellés traduits sont dans i18n (trust.clients).
import { LINKS } from '../config/links';
import type { UI } from '../i18n';

export interface Client {
  name: string;
  num: string;
  label: keyof UI['trust']['clients'];
  href?: string;
}

/** Clients mis en avant avec un chiffre. */
export const CLIENTS: Client[] = [
  { name: 'Pernod Ricard', num: '7', label: 'pernod' },
  { name: 'leboncoin', num: '17', label: 'lbc' },
  { name: 'Innovation Makers Alliance', num: '1', label: 'ima', href: LINKS.whitepaper },
];

/** Références sans chiffre pour l'instant : à passer dans CLIENTS dès qu'un chiffre existe. */
export const OTHER_CLIENTS = ['Intersport'];
