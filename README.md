# moemo.io

Site vitrine de moemo — *Context in motion*. Astro, statique, FR (`/`) et EN (`/en/`).

## Développer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
npm run preview  # sert dist/
```

## Structure

| Chemin | Rôle |
|---|---|
| `src/i18n/fr.ts` + `en.ts` | **Tous les textes FR/EN.** C'est ici qu'on modifie un texte. |
| `src/i18n/routes.ts` | Chemins des pages par langue. |
| `src/config/links.ts` | Liens externes (agenda, e-mail, Substack…). |
| `src/config/brand.ts` | Nom, fondatrice, e-mail, tagline. |
| `src/data/` | Clients, chiffres clés (avec sources), structure du parcours Services. |
| `src/views/` | Pages complètes (accueil, services), assemblées à partir des sections. |
| `src/components/sections/` | Une section de page = un composant. |
| `src/components/layout/` | En-tête, pied de page, contact, `<head>` (SEO, hreflang, OG), fond animé. |
| `src/components/*.astro` | Briques réutilisées (indicateur, carte mentoring, carte de service, pictos). |
| `src/layouts/Base.astro` | Gabarit commun qui assemble le tout. |
| `src/styles/global.css` | Tokens (couleurs, typo, rayons) et styles. |
| `src/scripts/motion/` | Effets au scroll, un module par effet : fond et halos, apparitions, nuage de mots, dessin de l'Approche. |
| `public/assets/` | Logos SVG, favicon, icônes, photo, image OG. |

## Déploiement

GitHub Actions (`.github/workflows/deploy.yml`) construit et publie sur GitHub Pages à chaque push sur `main`. Sur chaque PR, `.github/workflows/check.yml` lance le contrôle de types et le build.

Réglages GitHub (Settings → Pages), à ne pas modifier :
- **Source : GitHub Actions.** Le mode « Deploy from branch » publierait les fichiers source, pas le site.
- **Custom domain : `moemo.io`**, avec **Enforce HTTPS** coché.

Le domaine vit uniquement dans ces réglages. En publication par Actions, GitHub ignore tout fichier `CNAME` du repo : n'en ajoute pas.

## Référence design

Handoff « Moemo brief design 5 » : `README.md`, `DETAILS.md`, maquettes `Accueil` / `Services`, textes validés `Textes Site Moemo` (source de vérité des textes).

## Licence

© Atelier Moemo, tous droits réservés. Dépôt public pour consultation uniquement : code, textes, marque, logos, illustrations et photos ne peuvent pas être réutilisés sans accord écrit. Voir [`LICENSE`](LICENSE).
