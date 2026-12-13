# moemo.io

Site vitrine de moemo — _Context in motion_. Astro, statique, FR (`/`) et EN (`/en/`).

## Développer

Node 22 (voir `.nvmrc`).

```bash
npm ci           # installer (respecte package-lock.json)
npm run dev      # http://localhost:4321
npm run build    # génère dist/
npm run preview  # sert dist/
npm run check    # contrôle de types (comme en CI)
npm run format   # formatage Prettier (hors .astro), vérifié en CI
```

## Structure

| Chemin                         | Rôle                                                                                                                                                                                                                                           |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/i18n/fr.ts` + `en.ts`     | **Tous les textes FR/EN.** Un texte ne s'écrit jamais en dur dans un composant. `en.ts` est typé par `fr.ts` : une clé manquante casse le build.                                                                                               |
| `src/i18n/routes.ts`           | Chemins des pages par langue (`href`).                                                                                                                                                                                                         |
| `src/config/links.ts`          | Tous les liens externes.                                                                                                                                                                                                                       |
| `src/config/brand.ts`          | Identité de marque commune aux deux langues (nom, fondatrice, e-mail, tagline).                                                                                                                                                                |
| `src/data/`                    | Données affichées indépendantes de la langue : clients (`clients.ts`), chiffres et sources (`kpis.ts`).                                                                                                                                        |
| `src/data/services.ts`         | Structure du parcours Services : étapes, cartes, type de chaque carte.                                                                                                                                                                         |
| `src/data/approach.ts`         | Identifiants et ordre des étapes de l'Approche (textes dans i18n, pictos dans `components/step-art/`).                                                                                                                                         |
| `src/pages/`                   | Points d'entrée par langue (une ligne chacun) et 404 bilingue non indexée.                                                                                                                                                                     |
| `src/views/`                   | Pages complètes : `HomeView`, `ServicesView`. Assemblent les sections, sans markup propre ou presque.                                                                                                                                          |
| `src/layouts/Base.astro`       | Gabarit commun : polices, styles globaux, assemblage des composants de `layout/`.                                                                                                                                                              |
| `src/components/layout/`       | Morceaux du gabarit : `Head` (+ `Seo`, `OrgSchema`, `LangPreference`), `Backdrop`, `Header` (+ `LangSwitch`), `Contact`, `Footer`.                                                                                                             |
| `src/components/sections/`     | Une section de page = un composant (`home/`, `services/`).                                                                                                                                                                                     |
| `src/components/*.astro`       | Briques réutilisées : `Kpi`, `MentorCard` (variantes `panel` / `big`), `ServiceCard` (variantes par type), `StepArt` (choisit le picto d'une étape ; un fichier par picto dans `step-art/`).                                                   |
| `src/config/storage.ts`        | Clés `localStorage` / `sessionStorage`.                                                                                                                                                                                                        |
| `src/config/breakpoints.ts`    | Points de rupture utilisés par le JS (à garder synchronisés avec les `@media` du CSS).                                                                                                                                                         |
| `src/styles/`                  | `tokens.css` (seul endroit des valeurs brutes de couleur), `base.css`, puis un fichier par bloc dans `layout/`, `components/`, `sections/` (mêmes noms que les composants), `motion.css`. `global.css` les importe dans l'ordre de la cascade. |
| `src/scripts/motion/`          | Effets au scroll, un module par effet : `backdrop` (halos, passage au noir, progression), `reveal`, `cloud`, `hand` (dessin de l'Approche) ; `index.ts` les lance.                                                                             |
| `public/assets/`               | Logos SVG, favicon, icônes, photo, image OG.                                                                                                                                                                                                   |
| `.github/workflows/deploy.yml` | Build + publication GitHub Pages à chaque push sur `main`.                                                                                                                                                                                     |
| `.github/workflows/check.yml`  | Contrôle de types + build sur chaque PR (doit être vert avant de merger).                                                                                                                                                                      |
| `.github/dependabot.yml`       | Mises à jour mensuelles : 1 PR npm (sans versions majeures) + 1 PR actions GitHub.                                                                                                                                                             |

## Déploiement

GitHub Actions (`.github/workflows/deploy.yml`) construit et publie sur GitHub Pages à chaque push sur `main`. Sur chaque PR, `.github/workflows/check.yml` lance le contrôle de types et le build.

Réglages GitHub (Settings → Pages), à ne pas modifier :

- **Source : GitHub Actions.** Le mode « Deploy from branch » publierait les fichiers source, pas le site.
- **Custom domain : `moemo.io`**, avec **Enforce HTTPS** coché.

Le domaine vit uniquement dans ces réglages. En publication par Actions, GitHub ignore tout fichier `CNAME` du repo : n'en ajoute pas.

## Référence design

Le site est issu du handoff « Moemo brief design 5 » (maquettes et textes), qui n'est pas dans ce dépôt et n'est plus tenu à jour. **Le dépôt fait foi** : textes dans `src/i18n/`, règles de design dans `CLAUDE.md`.

## Licence

© Atelier Moemo, tous droits réservés. Dépôt public pour consultation uniquement : code, textes, marque, logos, illustrations et photos ne peuvent pas être réutilisés sans accord écrit. Voir [`LICENSE`](LICENSE).
