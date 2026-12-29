# Portfolio — Résumé du projet

**Produit :** portfolio professionnel personnel de Djibril Kounta, avec administration privée et blog technique.  
**Objectif :** aider un recruteur, un client ou un collaborateur à comprendre le profil, vérifier les réalisations et entrer en contact.  
**Statut :** périmètre cible validé par le développeur, 17 décembre 2026.  
**Document détaillé :** [PRD.md](PRD.md).

## 1. Concept

Une vitrine professionnelle pour présenter le profil de développeur logiciel Full Stack spécialisé dans l’écosystème .NET, les compétences réellement acquises, les formations, les expériences, les projets et les publications techniques. Le propriétaire dispose d’un espace privé pour maintenir ses informations à jour sans modifier le code ni redéployer le site à chaque changement éditorial.

L’ancien portfolio a été exploré dans le navigateur : quatre pages (Accueil, Projets, CV, Contact), seize projets fictifs, aperçus de CV français et anglais et liens professionnels. Les projets fictifs étaient des données d’expérimentation, pas des réalisations à afficher comme acquises. Le nouveau produit repart des besoins et non de l’ancienne implémentation.

## 2. Site public

| Page | Objectif |
|---|---|
| Accueil | Présentation, photo facultative, disponibilité réelle, compétences, formations, expériences et projets mis en avant |
| Projets | Catalogue filtrable par catégorie, technologie et statut ; fiches détaillées pour chaque projet publié |
| CV | À l’ouverture et à chaque changement de langue du site, sélectionner le CV correspondant. L’autre langue reste accessible sans modifier l’interface. Aperçu, consultation et téléchargement portent sur le même PDF. |
| Blog | Articles techniques librement consultables, catégories, recherche simple et fiches d’article |
| Contact | Coordonnées professionnelles et liens publics vérifiés, sans formulaire obligatoire |

Le site présente les travaux réellement réalisés ou leur état véritable (planifié, en développement, terminé, maintenu, archivé). La fiche projet décrit le problème, les utilisateurs, la contribution personnelle, le rôle de l’assistance IA si pertinent, les décisions, les fonctionnalités, les technologies effectivement utilisées, les preuves disponibles et les liens vérifiés. Le propriétaire choisit les projets à la une. Les projets fictifs et les liens provisoires ne sont pas publiés comme des preuves. Les visuels clients ne sont diffusés qu’après autorisation.

## 3. Administration privée

Un compte propriétaire unique, sans inscription publique ni gestion multi-utilisateur. Le tableau de bord permet de gérer :

- Profil, compétences et parcours ; coordonnées et réseaux professionnels.
- Projets : créer, modifier, réordonner, mettre à la une, prévisualiser, publier, retirer et archiver. Champs éditoriaux FR/EN, images, vidéo facultative, liens vers dépôt et démonstration lorsqu’ils existent.
- CV — un PDF français et un PDF anglais au maximum, sans historique. Le propriétaire peut téléverser, prévisualiser, publier, télécharger, remplacer ou supprimer chacun indépendamment. Un échec conserve le CV courant. Un remplacement réussi supprime l’ancien fichier et son aperçu.
- Blog : rédiger et prévisualiser des articles Markdown bilingues, choisir une catégorie, image de couverture facultative, mettre à jour, publier et retirer. Date et temps de lecture estimé.
- Paramètres éditoriaux, visibilité des contenus et gestion sécurisée du compte.

Aucun éditeur complet de CV, commentaire public, compte lecteur, messagerie, IA embarquée, abonnement ou automatisation éditoriale. Le blog sert à partager les apprentissages et des retours d’expérience authentiques.

## 4. Préférences communes

Le portfolio public et l’administration sont disponibles en français et en anglais avec bascule FR/EN. Les textes d’interface sont localisés ; le propriétaire renseigne les versions des contenus éditoriaux sans traduction automatique. Une traduction manquante ne produit pas de faux contenu.

Si le CV demandé manque, proposer explicitement l’autre langue disponible. Si aucun CV n’est publié, afficher un message sans lien de téléchargement.

Trois modes d’apparence : Light, Dark et System. Par défaut, suivre la préférence du système, et la langue de l’appareil si prise en charge (anglais sinon). L’utilisateur choisit ses préférences à tout moment, sans redémarrer et sans compte. Elles sont conservées localement. Design responsive, contrastes lisibles, navigation clavier et absence de flash de thème au chargement.

## 5. Qualité et réalisation

Une navigation simple, une présentation élégante, des liens réellement utiles, des pages publiques partageables et une visibilité correcte pour les moteurs de recherche. Les brouillons et fichiers privés ne doivent jamais être accessibles publiquement. Les anciennes adresses des CV remplacés ou supprimés ne donnent plus accès aux anciens PDF, même au propriétaire. Les modifications et téléversements sont réservés au propriétaire et validés ; le contenu Markdown ne doit pas exécuter de script malveillant.

Le site public intègre le français et l’anglais, les thèmes et la navigation accessible dès les fondations. L’accueil précède le catalogue, les fiches, la consultation des CV et le contact. Viennent ensuite l’API, l’espace propriétaire, la gestion des contenus et le blog. La mise en ligne suit la validation des contenus, des droits et de la restauration.

La [roadmap](ROADMAP.md) relie chaque bloc aux scénarios REC du PRD. La [stack](STACK.md) prévoit la CI de l’accueil en P07, les parcours Playwright dès P08, Docker Compose et les tests de l’API en P11. Les objectifs de formation restent internes.

### Livraison progressive

- **P07.10** — Tester l’accueil en ligne sur une prévisualisation privée après la recette mobile et ordinateur.
- **Après P10** — Ouvrir au public une première vitrine bilingue avec réalisations réelles autorisées, CV disponibles et contact vérifié.
- **P11 à P17** — Garder la vitrine en ligne pendant que l’API, l’administration et le blog évoluent en préproduction privée. Valider la version complète en P17.
- **P18** — Déployer la version complète en HTTPS via Docker et la CI/CD après approbation, avec sauvegardes, restauration testée et retour arrière.

**Critères de réussite :** un recruteur trouve rapidement le profil, une réalisation vérifiable, le CV approprié et un contact ; le propriétaire peut mettre à jour chaque type de contenu sans redéploiement ; le site reste lisible, accessible, bilingue et sécurisé. Le [PRD](PRD.md) détaille les exigences de fonctionnement.
