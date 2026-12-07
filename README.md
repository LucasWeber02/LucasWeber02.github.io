# Portfolio — Lucas Weber (BTS SIO SISR, épreuve E5)

Site statique (HTML/CSS/JS, aucune dépendance) prévu pour GitHub Pages.

## Mettre en ligne
1. Crée un dépôt public nommé `LucasWeber02.github.io`.
2. Dépose tout le contenu de ce dossier à la racine du dépôt (y compris `.nojekyll` et `.well-known/`).
3. Settings → Pages → Source : `Deploy from a branch` → `main` / `(root)`.
4. Le site est en ligne sur https://lucasweber02.github.io/

## Modifier le contenu
Tout le contenu est dans `js/data.js` (profil, réalisations, parcours, certifications, veille).
Cherche `TODO` pour voir ce qu'il reste à compléter. Les textes de l'interface sont dans `js/i18n.js`.

- Documents d'une réalisation : remplis `docs: [{ label: 'Compte rendu', url: 'assets/docs/xxx.pdf' }]`
- CV et tableau de synthèse PDF : dépose-les dans `assets/docs/` avec les noms indiqués dans `PROFILE`
- Articles de veille : ajoute-les dans `VEILLE.articles`

## Raccourcis
`1`–`9` sections · `T` terminal · `N` assistante NOVA · `D` thème · `L` langue · `Esc` fermer · `?` aide

## Après chaque modification
Change le numéro `?v=` des balises `<script>` et `<link>` dans `index.html` (ex. la date du jour),
sinon les navigateurs peuvent garder l'ancienne version en cache.
