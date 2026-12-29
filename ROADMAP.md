# Portfolio — Blocs GitHub Projects

[Résumé](RESUME.md) · [PRD](PRD.md) · [Stack](STACK.md)

Depuis Ubuntu, les consignes communes restent dans `/mnt/c/Codex/Projects/AGENTS.md` et le guide dans `/mnt/c/Codex/Projects/ENVIRONMENT.md`.

Chaque titre numéroté donne l’objectif et le titre de la carte. La description de la carte reprend tout le bloc. Les cases indiquent les livrables, les références REC renvoient aux scénarios du PRD. Noter les résultats et limites dans GitHub Projects avant clôture. L’ordre est conseillé. Le développeur choisit le bloc actif et gère son statut dans GitHub Projects.

**Déroulement du bloc.** Annoncer les décisions métier, les outils et le chemin de chaque fichier avant d’agir. Montrer les manipulations sur le produit réel. Demander un accord explicite avant toute opération invisible. Vérifier les critères ensemble, présenter le diff et les limites, puis demander si les notions sont comprises. Approfondir sur demande et attendre la validation avant le bloc suivant.

## Fondations du site

P01 à P03 préparent le projet sans changer les règles métier. Les données fictives servent aux tests dans le vrai frontend.

### P01 — Initialiser le dépôt et délimiter les dossiers

**Objectif** — Identifier une racine Git unique et séparer les sources des documents.

**PRD** — §§ 2, 12 et 14

**Décision métier** — Aucune règle métier ne change. Conserver les documents existants.

**Technique à expliquer** — Git, racine du dépôt et séparation du site et de l’API.

- [x] Conserver les quatre documents de référence.
- [x] Isoler le frontend et réserver l’API à P11.
- [x] Vérifier les exclusions Git avant tout envoi.

**Critères d’acceptation** — Montrer l’arborescence et le diff. Aucun dépôt imbriqué ni fichier secret. Aucun dépôt imbriqué dans la copie active.

### P02 — Démarrer le frontend Next.js avec TypeScript

**Objectif** — Afficher la page racine du Portfolio sous Ubuntu WSL.

**PRD** — ACC-01, § 10 · REC-01

**Décision métier** — Aucune donnée personnelle à cette étape.

**Technique à expliquer** — App Router, scripts de démarrage et fichiers générés.

- [x] Initialiser Next.js avec App Router et TypeScript strict.
- [x] Versionner les scripts npm et le fichier de verrouillage.
- [x] Contrôler le démarrage local et le typage.

**Critères d’acceptation** — Ouvrir la vraie page racine en local et vérifier la compilation TypeScript. Reproduire l’installation avec le verrou npm.

### P03 — Configurer Tailwind et un premier composant

**Objectif** — Rendre les actions principales lisibles et accessibles au clavier.

**PRD** — ACC-04, § 10 · REC-18

**Décision métier** — Les actions principales restent identifiables au clavier.

**Technique à expliquer** — Styles globaux, Tailwind CSS et composant de lien réutilisable.

- [x] Configurer Tailwind et les styles partagés.
- [x] Créer un lien réutilisable avec focus visible.

**Critères d’acceptation** — Le lien conserve un focus visible sur écran étroit et large. Rejouer le parcours avec Tab et Entrée en P07.9.

## De la prévisualisation privée à la première vitrine publique

### P04 — Appliquer les thèmes clair, sombre et système

**Objectif** — Respecter le choix clair, sombre ou système sur tout le site.

**PRD** — § 10 · REC-17, REC-18

**Décision métier** — La préférence locale prime sur le système.

**Technique à expliquer** — Variables CSS et initialisation du thème.

- [x] Appliquer les couleurs avant le premier affichage.
- [x] Mémoriser le choix explicite et permettre le retour au système.

**Critères d’acceptation** — Recharger chaque thème et modifier la préférence système. Rejouer REC-17 en P07.9, y compris le changement du système.

### P05 — Activer le français et l’anglais

**Objectif** — Conserver la langue choisie sans modifier les adresses.

**PRD** — ACC-05, § 10 · REC-15, REC-16

**Décision métier** — La langue absente ne doit produire aucun texte inventé.

**Technique à expliquer** — next-intl, messages et préférence locale.

- [x] Détecter FR ou EN et utiliser EN pour une langue non prise en charge.
- [x] Mémoriser le choix et traduire les libellés partagés.

**Critères d’acceptation** — Changer de langue sur mobile puis recharger. Vérifier le repli en anglais. Contrôler aussi les clés imbriquées en P07.8. Une variante éditoriale manquante reste indisponible.

### P06 — Construire la navigation partagée

**Objectif** — Donner accès aux destinations disponibles depuis une navigation commune.

**PRD** — ACC-04, ACC-05 · REC-01, REC-18

**Décision métier** — Les liens non disponibles restent masqués.

**Technique à expliquer** — Layout Next.js, header, nav, main et footer.

- [x] Partager en-tête, contenu principal et pied de page.
- [x] Intégrer les sélecteurs et masquer les liens sans destination.

**Critères d’acceptation** — Parcourir les destinations disponibles au clavier sans lien vide. Rejouer Tab, Entrée, Échap et le retour du focus en P07.9.

### P07 — Créer la page d’accueil

**Objectif** — Présenter le profil Full Stack .NET et les réalisations disponibles en français et en anglais.

**PRD** — ACC-01 à ACC-05, PRJ-03 · REC-01, REC-03, REC-15, REC-17, REC-18

**Décision métier** — Distinguer statut, contribution et preuve. Limiter les exemples fictifs aux environnements de test privés.

**Technique à expliquer** — Hiérarchie HTML et données typées.

- [x] P07.1 à P07.3 — Structurer l’accueil et les projets à la une bilingues.
- [x] P07.4 — Présenter le profil, le portrait et la disponibilité.
- [x] P07.5 — Regrouper les compétences par domaine.
- [x] P07.6 — Afficher expériences et formations.
- [x] P07.7 — Garder la navigation visible et proposer le menu mobile.
- [ ] P07.8 — Automatiser la CI du frontend et démontrer un échec suivi d’une correction.
- [ ] P07.9 — Rejouer la recette de l’accueil sur mobile et ordinateur, dans les deux langues et les trois modes de thème.
- [ ] P07.10 — Après la recette P07.9 et une CI réussie, déployer l’accueil sur une URL HTTPS privée. Vérifier le domaine, le DNS et les variables d’environnement. Automatiser la publication de la prévisualisation et identifier le commit testé.

**Recette de la prévisualisation** — Le propriétaire vérifie le rendu FR/EN sur téléphone et ordinateur. Sans autorisation, l’accès direct aux pages et aux ressources de test est refusé. Une URL non référencée ne suffit pas.

**Vérification DevOps** — Sur chaque pull request et chaque push sur `main`, exécuter sous Linux avec Node.js 24 dans `frontend/` les étapes `npm ci`, `npm run lint`, `npx --no-install tsc --noEmit --incremental false` et `npm run build`. Tester une erreur TypeScript sur une branche dédiée puis sa correction. Vérifier les clés FR/EN et configurer Dependabot pour npm et GitHub Actions.

**Critères d’acceptation** — Le projet est étiqueté fictif, sans visuel client ni réalisation inventée. Vérifier que la production exclut les exemples, que les titres restent visibles sous la barre et que les liens indisponibles restent masqués. Les fiches arrivent en P09, le CV et le contact en P10, l’édition en P13 et P14.

### P08 — Construire le catalogue filtrable

**Objectif** — Permettre de trouver un projet en combinant plusieurs critères.

**PRD** — PRJ-01, PRJ-07 · REC-02, REC-03

**Décision métier** — Les filtres se combinent et peuvent être effacés.

**Technique à expliquer** — État React et filtrage de listes.

- [ ] Étendre les données et les cartes avec catégorie, visuel facultatif et technologies.
- [ ] Combiner recherche textuelle, catégorie, statut et technologie.
- [ ] Afficher un état vide utile et réinitialiser tous les critères.
- [ ] Automatiser le parcours des filtres avec Playwright.

**Critères d’acceptation** — Combiner catégorie et statut, afficher le résultat vide puis réinitialiser. Inclure la recherche et le filtre technologique dans le test combiné.

### P09 — Relier les cartes aux fiches projet

**Objectif** — Partager une fiche stable depuis le catalogue ou l’accueil.

**PRD** — PRJ-02 à PRJ-04, PRJ-07, ACC-03 · REC-03, REC-04, REC-06

**Décision métier** — Chaque fiche possède une adresse stable.

**Technique à expliquer** — Composants React, props typées et routes App Router.

- [ ] Relier les cartes à une route par slug et conserver les URL après renommage.
- [ ] Présenter rôle, contraintes, décisions, contribution et preuves autorisées.
- [ ] Prévoir galerie, alternatives textuelles et absence de média ou de lien.
- [ ] Tester avec Playwright le partage et une adresse inconnue. Rejouer le retrait avec l’API en P14.

**Critères d’acceptation** — Deux cartes réutilisent le même composant et ouvrent deux fiches distinctes. Une URL inconnue affiche une page introuvable. Vérifier qu’un changement de titre préserve le lien partagé.

### P10 — Relier CV et contact

**Objectif** — Accéder au bon CV et aux coordonnées vérifiées depuis l’accueil.

**PRD** — ACC-01, ACC-04, CV-01, CV-05, CV-06, § 8 · REC-01, REC-07, REC-08b

**Décision métier** — Afficher uniquement les coordonnées et documents vérifiés. À l’ouverture et à chaque changement de langue du site, sélectionner le CV correspondant. Le choix manuel d’un autre CV laisse l’interface inchangée.

**Technique à expliquer** — État React du document sélectionné, liens accessibles et rendu conditionnel.

- [ ] Préparer et faire valider les CV FR et EN à partir du parcours réel.
- [ ] Relier l’aperçu, la consultation et le téléchargement au même document.
- [ ] Tester le choix manuel, le changement de langue et les cas avec un ou zéro PDF.
- [ ] Afficher uniquement les contacts vérifiés, sans collecte de messages.
- [ ] Après P10, publier la première vitrine en HTTPS après validation du propriétaire et réussite de la CI. Utiliser uniquement des projets réels, des médias autorisés et des coordonnées vérifiées. Exclure les exemples, les brouillons et les fonctions indisponibles.

**Recette publique** — Sans connexion, parcourir accueil, catalogue, fiche et contact en FR/EN. Tester chaque CV disponible et le repli prévu en cas d’absence. Vérifier les liens directs et pouvoir rétablir la version précédente ou retirer la première publication.

**Critères d’acceptation** — Sur téléphone, passer de l’accueil à une fiche puis au contact. Tester la bascule FR/EN et le choix manuel. L’aperçu, la consultation et le téléchargement utilisent le même PDF. Si le CV demandé manque, proposer explicitement l’autre langue. Si aucun CV n’est disponible, afficher un message sans lien PDF.

## API et administration privée

### P11 — Lire les projets publiés depuis ASP.NET Core

**Objectif** — Servir uniquement les projets publiés depuis l’API.

**PRD** — PRJ-01, PRJ-02, PRJ-04, § 12 · REC-04, REC-06, REC-12

**Décision métier** — Le visiteur ne reçoit que les projets publiés.

**Technique à expliquer** — Requête HTTP, DTO, migration EF Core et requête PostgreSQL.

- [ ] Définir les DTO, les erreurs et les migrations PostgreSQL avec EF Core.
- [ ] Démarrer frontend, API et base privée avec Compose.
- [ ] Relier catalogue, accueil et fiches aux données publiées.
- [ ] Tester les règles et l’intégration avec xUnit sur PostgreSQL isolé.
- [ ] Ouvrir une préproduction privée pour P11 à P17 avec le frontend, l’API et PostgreSQL isolés. Séparer données, secrets et volumes de la vitrine publique. Vérifier qu’un projet de test reste invisible sur le site public.

**Vérification DevOps** — Sur base vide, démarrer Next.js, ASP.NET Core et PostgreSQL avec Docker Compose. Appliquer les migrations et vérifier en CI avec xUnit que les brouillons restent privés. Ajouter NuGet et Docker à Dependabot.

**Critères d’acceptation** — Suivre un identifiant depuis la base jusqu'à la fiche. Un brouillon reste absent même par URL directe. Vérifier aussi que la recherche et les caches publics excluent les brouillons.

### P12 — Connecter le propriétaire

**Objectif** — Limiter l’administration au propriétaire.

**PRD** — ADM-01, § 12 · REC-12, REC-13

**Décision métier** — Seul le propriétaire peut administrer le site.

**Technique à expliquer** — Session Identity, cookie et autorisation côté serveur.

- [ ] Configurer Identity sans inscription publique, avec récupération d’accès et limitation des tentatives.
- [ ] Contrôler chaque opération côté serveur, les cookies et la protection antifalsification.
- [ ] Tester accès anonyme, révocation et déconnexion sans modification des données.
- [ ] En préproduction privée, vérifier la connexion du propriétaire et le refus des opérations anonymes sans exposer l’administration sur la vitrine P10.

**Critères d’acceptation** — Après déconnexion, rejouer une modification. L'API refuse et les données restent inchangées. Vérifier la récupération d’accès et le refus des opérations privées hors session.

### P13 — Modifier le profil

**Objectif** — Mettre à jour le profil public sans redéploiement.

**PRD** — ACC-01, ACC-02, ACC-05, ADM-02 à ADM-05, § 8 · REC-14 à REC-16, REC-19

**Décision métier** — Ne publier que les champs autorisés.

**Technique à expliquer** — Validation des formulaires et DTO.

- [ ] Créer le tableau de bord des brouillons, publications, CV et contenus incomplets.
- [ ] Éditer profil, compétences, expériences, formations, contacts et paramètres FR/EN.
- [ ] Valider les champs et contrôler les références des médias avant suppression.
- [ ] Vérifier l’affichage public, la confidentialité des brouillons et la conservation des données valides.
- [ ] En préproduction, modifier un profil de test en FR/EN et vérifier que le profil de la vitrine P10 reste inchangé.

**Critères d’acceptation** — Une saisie invalide laisse le profil public intact. Tester une traduction manquante et la suppression d’un média utilisé.

### P14 — Gérer le cycle de publication d’un projet

**Objectif** — Gérer une publication de sa création à son retrait.

**PRD** — PRJ-03 à PRJ-07, ADM-02 à ADM-05 · REC-04 à REC-06, REC-16, REC-19

**Décision métier** — La prévisualisation est privée.

**Technique à expliquer** — Formulaire, validation et actualisation des pages publiques.

- [ ] Créer et prévisualiser un brouillon privé bilingue avec catégories, médias et preuves.
- [ ] Valider les droits, traductions et liens avant publication.
- [ ] Réordonner catalogue et mises à la une, distinguer statut du projet et visibilité.
- [ ] Retirer ou archiver, conserver un historique éditorial minimal et vérifier les anciennes URL.
- [ ] En préproduction, publier puis retirer un projet de test et vérifier que son URL reste inaccessible sur la vitrine P10.

**Critères d’acceptation** — Prévisualiser, mettre à la une puis retirer le projet. Vérifier en session privée sans redéploiement. Après retrait, la fiche reste inaccessible par URL directe et depuis le cache public.

### P15 — Gérer les CV français et anglais sans historique

**Objectif** — Gérer séparément les PDF FR et EN sans historique de CV.

**PRD** — CV-01 à CV-06, ADM-04, ADM-05 · REC-07, REC-08, REC-08a, REC-08b, REC-11, REC-12

**Décision métier** — Un seul PDF par langue. Le propriétaire téléverse, prévisualise, publie, remplace ou supprime chaque CV indépendamment, sans historique privé.

**Technique à expliquer** — Unicité par langue, validation temporaire, remplacement sécurisé et suppression des fichiers et aperçus obsolètes.

- [ ] Réserver un emplacement par langue et valider type, taille et contenu avant publication.
- [ ] Prévisualiser en privé et nettoyer les fichiers temporaires en cas d’échec.
- [ ] Remplacer ou supprimer uniquement la langue choisie, retirer les anciens aperçus et URL.
- [ ] Tester interruption, PDF invalide, cache et conservation de l’autre langue.
- [ ] En préproduction, tester le remplacement et la suppression avec des PDF de test isolés. Vérifier que les CV publics restent inchangés.

**Critères d’acceptation** — Un téléversement interrompu ou invalide laisse le CV courant disponible. Après remplacement réussi ou suppression, vérifier que les anciens fichiers ont disparu du stockage actif et que leurs URL ne les servent plus, même au propriétaire. Vérifier que le CV de l’autre langue reste intact.

### P16 — Créer le blog Markdown

**Objectif** — Publier des articles Markdown bilingues dans un espace de lecture public.

**PRD** — BLG-01 à BLG-05, ADM-02 à ADM-05 · REC-09 à REC-12, REC-16, REC-19

**Décision métier** — Le texte éditorial ne peut pas exécuter de script.

**Technique à expliquer** — Rendu Markdig, assainissement HTML et recherche EF Core.

- [ ] Éditer brouillons, révisions privées, catégories et visuels autorisés.
- [ ] Appliquer les mêmes contrôles au rendu de prévisualisation et de publication.
- [ ] Filtrer par date et catégorie, rechercher et partager une adresse stable.
- [ ] Retirer ou archiver et vérifier la recherche, les médias et l’accès direct.
- [ ] En préproduction, vérifier le rendu et le retrait d’un article de test sans le rendre accessible sur la vitrine P10.

**Critères d’acceptation** — Comparer aperçu et publication. Un script de test reste inerte et un article retiré disparaît de la recherche. Vérifier également le refus de l’ancienne URL en session privée.

## Publication et maintenance

### P17 — Préparer les contenus réels

**Objectif** — Valider en préproduction les contenus de la version complète avec des preuves autorisées.

**PRD** — ACC-01 à ACC-05, PRJ-03, PRJ-07, CV-05, BLG-05, §§ 8 et 10 · REC-01, REC-03, REC-14 à REC-19

**Décision métier** — Retirer les exemples avant publication.

**Technique à expliquer** — Métadonnées, référencement et contrôle des liens.

- [ ] Confirmer les droits des clients, notamment ADEBOG, et retirer les exemples fictifs.
- [ ] Contrôler les informations publiques, médias, CV et liens dans les deux langues.
- [ ] Vérifier métadonnées, partage, sitemap et indexation des seules pages publiques.
- [ ] Mesurer les performances selon les seuils convenus et vérifier clavier, contrastes et mobile.
- [ ] Valider en préproduction la version complète destinée à remplacer la vitrine P10. Comparer les URL publiques, les CV et les contacts dans les deux langues. Consigner les écarts et obtenir l’accord du propriétaire avant P18.

**Critères d’acceptation** — Retirer les données fictives, vérifier les droits des médias et ouvrir chaque lien public dans les deux langues. Documenter les preuves de publication et les résultats de la recette avant livraison.

### P18 — Déployer et répéter la restauration

**Objectif** — Livrer la version complète approuvée et prouver qu’elle est restaurable.

**PRD** — ADM-05, §§ 12 et 14 · REC-01 à REC-20, y compris REC-08a et REC-08b

**Décision métier** — La restauration doit couvrir les médias et les données.

**Technique à expliquer** — HTTPS, configuration, sauvegarde coordonnée de la base et des fichiers.

- [ ] Construire les images validées et les publier dans GHCR avec le SHA du commit.
- [ ] Après approbation, sauvegarder, migrer et déployer par digest derrière Caddy en HTTPS.
- [ ] Vérifier la santé du site, les parcours Playwright FR/EN et les accès privés.
- [ ] Restaurer PostgreSQL et les médias dont les CV en environnement isolé. Tester le retour arrière.
- [ ] Surveiller disponibilité et erreurs, puis planifier les contrôles de maintenance.
- [ ] Basculer de la vitrine P10 vers la version complète validée en P17 via la chaîne CI/CD. Vérifier les anciennes URL et le parcours public en HTTPS. En cas d’échec, rétablir la vitrine et contrôler l’intégrité des données.

**Vérification DevOps** — Après validation de la CI, publier les images dans GHCR puis déployer par digest derrière Caddy en HTTPS après approbation. Vérifier le site FR/EN avec Playwright, restaurer PostgreSQL et les CV sur une cible isolée et tester le retour arrière.

**Critères d’acceptation** — Sur une copie isolée, restaurer une fiche et son PDF. Rejouer les tests publics et privés après chaque mise à jour. Confirmer la compatibilité du schéma avant retour aux images précédentes. Sinon appliquer la restauration testée.
