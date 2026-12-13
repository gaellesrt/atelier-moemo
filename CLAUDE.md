# CLAUDE.md

Consignes pour une IA (Claude Code ou autre) qui travaille sur ce repo. À tenir à jour quand l'organisation change.

## Le projet

Site vitrine de **moemo** (Atelier Moemo, Gaëlle Seret) : https://moemo.io. Cabinet qui aide les organisations data à créer un langage partagé entre métiers, tech et données (Domain-Driven Design, data mesh). Audience : CDO et dirigeants. Objectif unique du site : **réserver un mentoring** (lien agenda Google).

- **Stack :** Astro 5, site 100 % statique, TypeScript. Pas de framework UI, pas de CMS, pas de base de données.
- **Langues :** français par défaut sur `/`, anglais sur `/en/` (i18n natif d'Astro, `prefixDefaultLocale: false`).
- **Pages :** Accueil (`/`, `/en/`) et Services (`/services/`, `/en/services/`).

## Commandes

```bash
npm ci            # installer (respecte package-lock.json)
npm run dev       # http://localhost:4321
npm run build     # génère dist/ ; doit passer sans erreur avant toute PR
npm run preview   # sert dist/
npm run check     # contrôle de types (@astrojs/check en devDependency, même commande qu'en CI)
```

Pas de suite de tests. Vérifier visuellement : desktop 1280 px, mobile 390 px, `prefers-reduced-motion`, et JavaScript désactivé.

## Où est quoi

| Chemin | Rôle |
|---|---|
| `src/i18n/fr.ts` + `en.ts` | **Tous les textes FR/EN.** Un texte ne s'écrit jamais en dur dans un composant. `en.ts` est typé par `fr.ts` : une clé manquante casse le build. |
| `src/i18n/routes.ts` | Chemins des pages par langue (`href`). |
| `src/config/links.ts` | Tous les liens externes. |
| `src/config/brand.ts` | Identité de marque commune aux deux langues (nom, fondatrice, e-mail, tagline). |
| `src/data/` | Données affichées indépendantes de la langue : clients (`clients.ts`), chiffres et sources (`kpis.ts`). |
| `src/data/services.ts` | Structure du parcours Services : étapes, cartes, type de chaque carte. |
| `src/data/approach.ts` | Identifiants et ordre des étapes de l'Approche (textes dans i18n, pictos dans `components/step-art/`). |
| `src/pages/` | Points d'entrée par langue (une ligne chacun) et 404 bilingue non indexée. |
| `src/views/` | Pages complètes : `HomeView`, `ServicesView`. Assemblent les sections, sans markup propre ou presque. |
| `src/layouts/Base.astro` | Gabarit commun : polices, styles globaux, assemblage des composants de `layout/`. |
| `src/components/layout/` | Morceaux du gabarit : `Head` (+ `Seo`, `OrgSchema`, `LangPreference`), `Backdrop`, `Header` (+ `LangSwitch`), `Contact`, `Footer`. |
| `src/components/sections/` | Une section de page = un composant (`home/`, `services/`). |
| `src/components/*.astro` | Briques réutilisées : `Kpi`, `MentorCard` (variantes `panel` / `big`), `ServiceCard` (variantes par type), `StepArt` (choisit le picto d'une étape ; un fichier par picto dans `step-art/`). |
| `src/config/storage.ts` | Clés `localStorage` / `sessionStorage`. |
| `src/config/breakpoints.ts` | Points de rupture utilisés par le JS (à garder synchronisés avec les `@media` du CSS). |
| `src/styles/global.css` | Tokens (en tête) puis styles par bloc. |
| `src/scripts/motion/` | Effets au scroll, un module par effet : `backdrop` (halos, passage au noir, progression), `reveal`, `cloud`, `hand` (dessin de l'Approche) ; `index.ts` les lance. |
| `public/assets/` | Logos SVG, favicon, icônes, photo, image OG. |
| `.github/workflows/deploy.yml` | Build + publication GitHub Pages à chaque push sur `main`. |
| `.github/workflows/check.yml` | Contrôle de types + build sur chaque PR (doit être vert avant de merger). |
| `.github/dependabot.yml` | Mises à jour mensuelles : 1 PR npm (sans versions majeures) + 1 PR actions GitHub. |

## Règles de design (handoff « Moemo brief design 5 », à respecter)

- **Source de vérité des textes :** `src/i18n/fr.ts` + `en.ts`. Le document « Textes Site Moemo » du handoff n'est plus tenu à jour : en cas d'écart avec lui ou avec une maquette, le repo fait foi.
- **Voix :** « moemo » pour la marque, « Gaëlle » pour la personne. Pas de « nous » / « we » pour désigner Gaëlle seule.
- **Typo :** Nunito (titres, graisses fines 300/400) et Manrope (texte). Pas de serif, sauf exception validée : les témoignages de la page Services (feuilles « papier », Georgia via `--font-quote`). Polices hébergées dans le site via Fontsource (importées dans `layouts/Base.astro`) : ne pas réintroduire Google Fonts (vitesse, RGPD). Une nouvelle graisse = un nouvel import.
- **Couleurs :** utiliser les variables de `global.css` (`--violet` `#6B28E0`, `--violet-bright` `#8F48FF`, `--cream` `#FFFCF8`, `--dark` `#0E0E12`…), jamais une nouvelle valeur en dur.
- **Italique violet :** réservé au mot *contexte* / *context*. Seule exception validée : « une heure. » dans le titre de la page Services.
- **Animations :** déclenchées au scroll uniquement. Aucun effet au pointeur (pas de magnétisme, d'inclinaison, de parallaxe souris).
- **`prefers-reduced-motion` :** couper toutes les animations et afficher les états finaux.
- **Liens externes :** soulignés violet `#8F48FF` + « ↗ », `target="_blank" rel="noopener"`.
- **Responsive :** breakpoint principal 820 px ; cibles tactiles ≥ 44 px.
- **Écarté, ne pas réintroduire :** effets au pointeur, taches aquarelle texturées, trait fin sous les titres, plusieurs fonds de carnet (seulement les points), flèche « scroll ».

## Fonctionnement à connaître

- **Partie sombre (Confiance, Contact, pied de page) :** le fond noir est peint par `scripts/motion/backdrop.ts` sur un canvas fixe, au scroll, pour laisser voir les halos. Le CSS donne un fond sombre de secours tant que la classe `motion-ready` n'est pas posée sur `<html>`. Ne pas supprimer ce secours : sans lui, le texte blanc devient illisible si le JS ne tourne pas.
- **Apparitions :** les éléments `[data-reveal]` ne sont masqués que si `<html>` a la classe `js` (posée par un script inline dans `<head>`).
- **Langue :** le choix fait via le sélecteur FR · EN est mémorisé (`localStorage` `moemo-lang`). Pas de redirection selon la langue du navigateur, pour ne pas gêner l'indexation de `/en/`.

## Déploiement

- Tout merge sur `main` part en production (≈ 1 min 20). Travailler sur une branche et passer par une PR.
- GitHub Settings → Pages : **Source = GitHub Actions**, **Custom domain = `moemo.io`**, **Enforce HTTPS** coché. Ne pas repasser en « Deploy from branch ».
- **Pas de fichier `CNAME` dans le repo :** en publication par Actions, GitHub l'ignore. Le domaine vit uniquement dans les réglages.

## Branches et PR

- **Une seule branche de travail : `travaux`, avec une seule PR ouverte vers `main`.** Ne pas créer une branche par modification.
- Chaque modification = un commit sur `travaux` (un commit = un sujet, message clair). La description de la PR liste les changements visibles à l'écran et se met à jour à chaque ajout.
- Merger la PR = publier. Après le merge, recréer `travaux` depuis `main` (`git checkout -B travaux origin/main`) et rouvrir une PR au prochain changement.
- Seules exceptions : les PR de Dependabot, et une migration risquée (ex. version majeure d'Astro) qui mérite d'être testée à part.
- Dans GitHub, l'option « Automatically delete head branches » supprime la branche à chaque merge.

## Conventions

- Le JS cible uniquement des attributs `data-*`, jamais des classes CSS : renommer une classe ne doit rien casser côté script.
- Le markup vit dans les composants ; le JS l'anime mais ne le crée pas.
- Textes des commits, PR et commentaires de code en français.
