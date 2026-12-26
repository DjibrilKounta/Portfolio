# Portfolio — Blocs GitHub Projects

[Résumé](RESUME.md) · [PRD](PRD.md) · [Stack](STACK.md) · [Méthode commune](../AGENTS.md) · [Plan global](../ROADMAP.md)

Chaque titre numéroté donne l’objectif et le titre de la carte. Copier les trois lignes qui suivent dans sa description. L’ordre est conseillé. Le développeur choisit le bloc actif et gère son statut dans GitHub Projects.

**Déroulement du bloc.** Annoncer les décisions métier, les outils et le chemin de chaque fichier avant d’agir. Montrer les manipulations sur le produit réel. Demander un accord explicite avant toute opération invisible. Vérifier les critères ensemble, présenter le diff et les limites, puis demander si les notions sont comprises. Approfondir sur demande et attendre la validation avant le bloc suivant.

## Fondations du site

P01 à P03 préparent le projet sans changer les règles métier. Les données fictives servent aux tests dans le vrai frontend.

### P01 — Initialiser le dépôt et délimiter les dossiers

- **Décision métier** — Aucune règle métier ne change. Conserver les documents existants.
- **Technique à expliquer** — Git, racine du dépôt et séparation du site et de l’API.
- **Critères d’acceptation** — Montrer l’arborescence et le diff. Aucun dépôt imbriqué ni fichier secret.

### P02 — Démarrer le frontend Next.js avec TypeScript

- **Décision métier** — Aucune donnée personnelle à cette étape.
- **Technique à expliquer** — App Router, scripts de démarrage et fichiers générés.
- **Critères d’acceptation** — Ouvrir la vraie page racine en local et vérifier la compilation TypeScript.

### P03 — Configurer Tailwind et un premier composant

- **Décision métier** — Les actions principales restent identifiables au clavier.
- **Technique à expliquer** — Styles globaux, Tailwind CSS et composant de lien réutilisable.
- **Critères d’acceptation** — Le lien conserve un focus visible sur écran étroit et large.

## Site public avec données fictives

### P04 — Appliquer les thèmes clair, sombre et système

- **Décision métier** — La préférence locale prime sur le système.
- **Technique à expliquer** — Variables CSS et initialisation du thème.
- **Critères d’acceptation** — Recharger chaque thème et modifier la préférence système.

### P05 — Activer le français et l’anglais

- **Décision métier** — La langue absente ne doit produire aucun texte inventé.
- **Technique à expliquer** — next-intl, messages et préférence locale.
- **Critères d’acceptation** — Changer de langue sur mobile puis recharger. Vérifier le repli en anglais.

### P06 — Construire la navigation partagée

- **Décision métier** — Les liens non disponibles restent masqués.
- **Technique à expliquer** — Layout Next.js, header, nav, main et footer.
- **Critères d’acceptation** — Parcourir les destinations disponibles au clavier sans lien vide.

### P07 — Créer la page d’accueil

- **Vérification DevOps** — Activer la CI du frontend. Vérifier qu’une erreur TypeScript fait échouer le contrôle puis que la correction passe.

- **Décision métier** — Distinguer statut, contribution et preuve. Réserver les exemples fictifs au développement.
- **Technique à expliquer** — Hiérarchie HTML et données typées.
- **Critères d’acceptation** — Le projet est étiqueté fictif, sans visuel client ni réalisation inventée.

### P08 — Construire le catalogue filtrable

- **Décision métier** — Les filtres se combinent et peuvent être effacés.
- **Technique à expliquer** — État React et filtrage de listes.
- **Critères d’acceptation** — Combiner catégorie et statut, afficher le résultat vide puis réinitialiser.

### P09 — Relier les cartes aux fiches projet

- **Décision métier** — Chaque fiche possède une adresse stable.
- **Technique à expliquer** — Composants React, props typées et routes App Router.
- **Critères d’acceptation** — Deux cartes réutilisent le même composant et ouvrent deux fiches distinctes. Une URL inconnue affiche une page introuvable.

### P10 — Relier CV et contact

- **Décision métier** — Afficher uniquement les coordonnées et documents vérifiés. À l’ouverture et à chaque changement de langue du site, sélectionner le CV correspondant. Le choix manuel d’un autre CV laisse l’interface inchangée.
- **Technique à expliquer** — État React du document sélectionné, liens accessibles et rendu conditionnel.
- **Critères d’acceptation** — Sur téléphone, passer de l’accueil à une fiche puis au contact. Tester la bascule FR/EN et le choix manuel. L’aperçu, la consultation et le téléchargement utilisent le même PDF. Si le CV demandé manque, proposer explicitement l’autre langue. Si aucun CV n’est disponible, afficher un message sans lien PDF.

## API et administration privée

### P11 — Lire les projets publiés depuis ASP.NET Core

- **Vérification DevOps** — Démarrer la pile Compose sur base vide, appliquer les migrations et tester que les brouillons restent privés.

- **Décision métier** — Le visiteur ne reçoit que les projets publiés.
- **Technique à expliquer** — Requête HTTP, DTO, migration EF Core et requête PostgreSQL.
- **Critères d’acceptation** — Suivre un identifiant depuis la base jusqu'à la fiche. Un brouillon reste absent même par URL directe.

### P12 — Connecter le propriétaire

- **Décision métier** — Seul le propriétaire peut administrer le site.
- **Technique à expliquer** — Session Identity, cookie et autorisation côté serveur.
- **Critères d’acceptation** — Après déconnexion, rejouer une modification. L'API refuse et les données restent inchangées.

### P13 — Modifier le profil

- **Décision métier** — Ne publier que les champs autorisés.
- **Technique à expliquer** — Validation des formulaires et DTO.
- **Critères d’acceptation** — Une saisie invalide laisse le profil public intact.

### P14 — Gérer le cycle de publication d’un projet

- **Décision métier** — La prévisualisation est privée.
- **Technique à expliquer** — Formulaire, validation et actualisation des pages publiques.
- **Critères d’acceptation** — Prévisualiser, mettre à la une puis retirer le projet. Vérifier en session privée sans redéploiement.

### P15 — Gérer les CV français et anglais sans historique

- **Décision métier** — Un seul PDF par langue. Le propriétaire téléverse, prévisualise, publie, remplace ou supprime chaque CV indépendamment, sans historique privé.
- **Technique à expliquer** — Unicité par langue, validation temporaire, remplacement sécurisé et suppression des fichiers et aperçus obsolètes.
- **Critères d’acceptation** — Un téléversement interrompu ou invalide laisse le CV courant disponible. Après remplacement réussi ou suppression, vérifier que les anciens fichiers ont disparu du stockage actif et que leurs URL ne les servent plus, même au propriétaire. Vérifier que le CV de l’autre langue reste intact.

### P16 — Créer le blog Markdown

- **Décision métier** — Le texte éditorial ne peut pas exécuter de script.
- **Technique à expliquer** — Rendu Markdig, assainissement HTML et recherche EF Core.
- **Critères d’acceptation** — Comparer aperçu et publication. Un script de test reste inerte et un article retiré disparaît de la recherche.

## Publication et maintenance

### P17 — Préparer les contenus réels

- **Décision métier** — Retirer les exemples avant publication.
- **Technique à expliquer** — Métadonnées, référencement et contrôle des liens.
- **Critères d’acceptation** — Retirer les données fictives, vérifier les droits des médias et ouvrir chaque lien public dans les deux langues.

### P18 — Déployer et répéter la restauration

- **Vérification DevOps** — Déployer les images GHCR, tester le site FR/EN et restaurer PostgreSQL et les fichiers des CV sur une cible isolée.

- **Décision métier** — La restauration doit couvrir les médias et les données.
- **Technique à expliquer** — HTTPS, configuration, sauvegarde coordonnée de la base et des fichiers.
- **Critères d’acceptation** — Sur une copie isolée, restaurer une fiche et son PDF. Rejouer les tests publics et privés après chaque mise à jour.
