# Portfolio — Stack simplifiée

[Résumé](RESUME.md) · [Exigences](PRD.md)

## Environnement de développement

Cible après migration validée : `~/Projects/Portfolio` dans Ubuntu WSL 2. Ouvrir le dossier avec VS Code WSL et exécuter Next.js et npm dans Bash. Prévoir le SDK .NET et PostgreSQL côté Linux au bloc API.

[Guide commun](../ENVIRONMENT.md) · Depuis Ubuntu après migration, consulter `/mnt/c/Codex/Projects/ENVIRONMENT.md`.

## Docker et CI/CD prévus

GitHub Actions vérifie chaque pull request et chaque push sur `main` sous Linux. Exécuter `npm ci`, lint, contrôle TypeScript et build. Ajouter xUnit avec PostgreSQL isolé dès le bloc API puis Playwright sur les parcours critiques. Dependabot propose les mises à jour npm, NuGet, Docker et Actions. Les tests utilisent des données fictives sans secrets de production.

Docker Compose réunit interface, API et PostgreSQL sur réseau privé. Séparer les volumes persistants des images. Après validation de `main`, publier les images applicatives dans GitHub Container Registry (GHCR) avec le SHA du commit. Après approbation, sauvegarder les données, appliquer les migrations et déployer par digest sur VPS Linux derrière Caddy en HTTPS. Vérifier la santé et le parcours critique. En cas d’échec, rétablir les images précédentes si le schéma reste compatible, sinon appliquer le plan de restauration testé.

## Socle web

- React et TypeScript avec Tailwind CSS. Ajouter seulement les composants shadcn/ui utiles. Prévoir FR/EN et les thèmes clair, sombre et système, mémorisés localement.
- Commencer avec les états React et fetch. Une seule API C# sous ASP.NET Core sur .NET LTS, organisée en contrôleurs, services métier, DTO et accès aux données. Utiliser la validation et la journalisation intégrées.
- PostgreSQL avec Entity Framework Core et Npgsql. Versionner les migrations. Privilégier une même origine pour le site et l'API, des cookies HttpOnly et Secure en production et une protection antifalsification des requêtes de modification.
- xUnit pour les règles et les tests d'intégration, puis Playwright pour les parcours critiques.

## Choix propres au portfolio

Utiliser Next.js avec App Router et next-intl dès le départ pour les pages publiques partageables et le référencement. Commencer avec des données fictives. Lors du branchement à l'API, rendre les pages publiques avec les contenus publiés à jour, sans redéploiement. Garder l'administration hors du cache public.

- Un compte propriétaire avec ASP.NET Core Identity et cookies. Aucune inscription publique.
- Articles Markdown avec Markdig côté serveur, HTML brut désactivé, liens contrôlés et rendu assaini. Gérer séparément les traductions éditoriales.
- CV et images sur un volume persistant sauvegardé, hors racine publique. Dans PostgreSQL, une contrainte unique sur la langue limite les CV à un document FR et un EN. Aucun historique des CV en base ou dans l’administration.
- Stocker temporairement le nouveau PDF pour validation et prévisualisation privée. En cas d’échec, nettoyer le fichier temporaire et garder le document courant. Après publication, supprimer l’ancien PDF et son aperçu. À la suppression, retirer uniquement les données et fichiers de la langue choisie.
- L’API vérifie que l’identifiant demandé correspond toujours au PDF courant publié. Éviter la mise en cache des PDF et aperçus obsolètes. En React, initialiser la langue du CV depuis l’interface et la resynchroniser à chaque changement de langue du site. Le sélecteur de CV agit uniquement sur le document. Utiliser le même identifiant pour l’aperçu, la consultation et le téléchargement.

## Étapes et vérifications

1. Construire accueil, projets, CV et contact. Vérifier les liens, le clavier et les deux langues sur mobile.
2. Relier le catalogue à PostgreSQL. Publier puis retirer un projet et vérifier la page publique par son URL directe.
3. Ajouter la connexion et l’administration. Tester les deux langues, la proposition explicite de l’autre CV et l’absence des deux documents. Simuler un échec puis remplacer et supprimer un CV. Vérifier le stockage, les anciennes URL et l’intégrité de l’autre langue.
4. Ajouter le blog, la prévisualisation et une recherche EF Core simple. Tester un article contenant du HTML malveillant.

**À différer** — stockage externe, moteur de recherche dédié et CMS tiers. Pour un premier déploiement, un VPS avec Caddy et des sauvegardes restaurables suffit si le volume le permet.
