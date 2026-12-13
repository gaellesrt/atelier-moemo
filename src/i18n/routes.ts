import type { Lang } from './index';

export type Page = '' | 'services';

/** Chemin d'une page dans une langue donnée. */
export const href = (lang: Lang, page: Page = '') =>
  (lang === 'fr' ? '/' : '/en/') + (page ? page + '/' : '');
