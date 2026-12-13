// Étapes de l'Approche, dans l'ordre d'affichage. Textes : i18n approach.steps ; pictos : components/step-art/.
export const APPROACH_STEPS = ['clarify', 'connect', 'share', 'act'] as const;
export type ApproachStep = (typeof APPROACH_STEPS)[number];
