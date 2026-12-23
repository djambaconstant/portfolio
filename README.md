Site en ligne : https://djambaconstant.djambagroup.com

# Portfolio de Djamba Constant Foksouna

Site professionnel bilingue (FR / EN) de Djamba Constant Foksouna : Data Scientist, consultant IA et fondateur de Djamba Group (Abidjan).

**Stack :** Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Keystatic (admin) · Supabase · Resend · Cloudflare Turnstile · Umami · @react-pdf/renderer.

## Démarrer en local

```bash
npm install
npm run photo -- "chemin/vers/photo-pro.jpg"   # une seule fois : recadre la photo
cp .env.example .env.local                        # facultatif en local
npm run dev
```

Ouvrir http://localhost:3000 (redirige vers `/fr` ou `/en` selon le navigateur).

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Téléphone WhatsApp, e-mail, liens LinkedIn / GitHub, plateformes freelance | `site.config.ts` |
| Titre, accroche, parcours, compétences, certifications, services, page À propos | `src/content/profile.ts` |
| Textes d'interface (boutons, libellés) | `src/content/ui.ts` |
| **Projets et témoignages** | **Admin : http://localhost:3000/keystatic** |
| Couleurs et typographie | `src/app/globals.css` |

### Ajouter un projet en moins de 10 minutes (F15)

1. `npm run dev`, puis ouvrir `/keystatic` → **Projets** → **Ajouter**.
2. Remplir le titre, le résumé, le domaine, les outils, les chiffres clés et les 5 rubriques de l'étude de cas (FR et EN).
3. Déposer une capture réelle comme image de couverture.
4. Enregistrer : un fichier `content/projects/<nom>.json` est créé. `git commit` + `git push` → Vercel publie.

Les compétences cochées dans « Outils » relient automatiquement le projet à la page Compétences (F09), aux filtres de la galerie (F07) et au CV PDF (F05).

### Ajouter un témoignage (F12)

`/keystatic` → **Témoignages**. Le témoignage n'apparaît sur le site **que si la case « Accord écrit obtenu » est cochée**.

## Pages

| FR | EN |
|---|---|
| `/fr` | `/en` |
| `/fr/projets`, `/fr/projets/[slug]` | `/en/projects`, `/en/projects/[slug]` |
| `/fr/services` | `/en/services` |
| `/fr/conseil-ia` | `/en/ai-consulting` |
| `/fr/parcours` | `/en/journey` |
| `/fr/competences` | `/en/skills` |
| `/fr/a-propos` | `/en/about` |
| `/fr/contact` | `/en/contact` |
| `/fr/cv` | `/en/resume` |
| `/fr/mentions-legales` | `/en/legal-notice` |

CV PDF : `/api/cv?lang=fr` et `/api/cv?lang=en` (générés à la volée à partir de `profile.ts` et des projets).

## Mise en ligne (Vercel)

1. Pousser le dépôt sur GitHub, l'importer dans Vercel.
2. Renseigner les variables de `.env.example` dans Vercel → Settings → Environment Variables.
3. **Supabase :** créer un projet, exécuter `supabase/schema.sql` dans le SQL Editor.
4. **Resend :** vérifier le domaine, puis définir `CONTACT_FROM`.
5. **Turnstile :** créer un widget pour le domaine, copier les deux clés.
6. **Cal.com :** créer deux types d'événements (15 et 30 min) et coller leurs liens.
7. **Umami :** créer le site, copier l'identifiant.
8. **Search Console + Bing :** coller les codes de vérification, puis soumettre `https://<domaine>/sitemap.xml`.
9. **Admin en production :** définir `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO=djambaconstant/<depot>`, ouvrir `/keystatic` et suivre l'assistant de création de l'application GitHub.

## Checklist avant lancement

- [ ] Liens de vérification des certificats (`verifyUrl` dans `profile.ts`)
- [ ] Captures réelles pour chaque projet (le cacao et Ecobank n'en ont pas encore)
- [ ] Étude de cas Ecobank (actuellement « en préparation »)
- [ ] Liens Cal.com, clés Resend / Turnstile / Supabase / Umami
- [ ] Nom de domaine et `NEXT_PUBLIC_SITE_URL`
- [ ] Tester les 4 parcours du cahier des charges et Lighthouse mobile ≥ 90
