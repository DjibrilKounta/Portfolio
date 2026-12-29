# Portfolio — Product Requirements Document (PRD)

**Produit :** portfolio professionnel personnel de Djibril Kounta, avec administration privée et blog technique.  
**Version :** 1.1 — révision de cohérence du 28 décembre 2026.

**Statut :** périmètre validé, réalisation et recette progressives.

**Document associé :** [RESUME.md](RESUME.md).

Ce PRD définit les fonctionnalités et résultats attendus, pas la stack. Les choix techniques figurent dans [STACK.md](STACK.md) et le découpage dans [ROADMAP.md](ROADMAP.md). L’ancien portfolio a été exploré comme référence fonctionnelle : les données fictives de test ne sont pas des expériences professionnelles acquises.

## 1. Vision et objectifs

Le portfolio présente le profil de Djibril Kounta, développeur logiciel Full Stack spécialisé dans l’écosystème .NET, ses compétences, ses formations, son parcours et ses réalisations. Il aide les recruteurs, les clients et les collaborateurs à trouver rapidement une preuve de travail et un moyen de contact. Il sert aussi de démonstration de qualité logicielle : sécurité, lisibilité, maintenabilité, honnêteté concernant les réalisations et usage raisonné de l’assistance IA.

Le propriétaire doit pouvoir gérer ses contenus sans modifier le code et sans redéployer le site à chaque modification éditoriale. Un blog technique lui permet de documenter ses apprentissages, décisions et retours d’expérience.

## 2. Périmètre

| Domaine | Version cible |
|---|---|
| Site public | Accueil, Projets, fiches projet, CV, Blog, Contact |
| Gestion des projets | CRUD éditorial, statuts, tri, catégories, visuels, liens, mise à la une |
| CV | Deux versions linguistiques, aperçu, consultation et téléchargement |
| Blog | Rédaction Markdown avec prévisualisation, catégories, publication, retrait |
| Administration | Un seul compte propriétaire, profil, compétences, projets, CV, articles et paramètres |
| Localisation | FR/EN sur toutes les interfaces et contenus éditoriaux prévus |
| Apparence | Light, Dark, System ; préférence persistante |
| Qualité | Responsive, clavier, référencement, sécurité des médias et brouillons, maintenance |

Hors périmètre : compte lecteur, commentaire, newsletter, messagerie, formulaire de contact obligatoire, éditeur de CV complet, traduction automatique, service IA embarqué, commerce ou abonnement. Pas de gestion multi-rôles ou de tenants pour ce projet personnel.

## 3. Utilisateurs et accès

| Action | Visiteur | Propriétaire |
|---|---|---|
| Consulter profil, projets/articles publiés, CV publié | Oui | Oui |
| Filtrer et rechercher le contenu public | Oui | Oui |
| Télécharger le CV courant | Oui | Oui |
| Choisir langue et thème | Oui | Oui |
| Lire un brouillon ou une prévisualisation privée | Non | Oui |
| Créer, modifier, publier, retirer ou archiver | Non | Oui |
| Téléverser ou remplacer des fichiers | Non | Oui |
| Gérer son compte et paramètres éditoriaux | Non | Oui |

Pas d'inscription publique. Le compte propriétaire est initialisé de façon sécurisée, dispose d’une connexion, déconnexion et méthode de récupération. Le contrôle d’autorisation est effectué côté serveur sur toutes les actions et ressources privées, y compris l’adresse directe d’un fichier ; masquer un bouton ne suffit pas.

## 4. Accueil et informations publiques (ACC)

- **ACC-01 :** présenter nom public, intitulé professionnel, présentation courte, photo facultative, intérêts et disponibilité actuelle. Appels à l’action vers projets sélectionnés, CV et contact.
- **ACC-02** — Présenter les expériences, les formations et les compétences professionnelles maîtrisées, regroupées par domaine et illustrées par des réalisations concrètes. Les objectifs d’apprentissage et technologies envisagées restent dans l’organisation interne. Décrire fidèlement les contributions et le statut des formations.
- **ACC-03 :** montrer quelques projets à la une choisis par le propriétaire, avec statut réel et lien vers leur fiche. Si aucun projet n’est publiable, ne pas afficher de faux exemple.
- **ACC-04 :** nav et pied de page cohérents, accès aux destinations publiées depuis l’accueil (Projets, CV, Blog, Contact et fiches via le catalogue), lien de profil/réseau uniquement si renseigné et confirmé. Les liens provisoires et destinations vides sont masqués.
- **ACC-05 :** contenu éditorial mis à jour depuis l’administration, disponible en FR/EN. Compatibilité téléphone et ordinateur ; titres, liens et images accessibles.

## 5. Catalogue et fiches de projets (PRJ)

### 5.1 Données de projet

| Champ | Description |
|---|---|
| Identité | Identifiant stable, nom, adresse lisible et stable, catégorie, type (personnel, freelance, open source, jeu, autre) |
| Statut réel | Planifié, en développement, terminé, maintenu, archivé |
| Contenu | Résumé, description détaillée, rôle et contribution, problème, fonctionnalités, arbitrages et limites |
| Technologies | Liste des technologies effectivement utilisées ou envisagées si clairement indiqué |
| Preuves | Captures autorisées, galerie, démonstration/vidéo facultative, tests ou résultats réellement observés |
| Liens | Dépôt public, démonstration, publication ou site si disponible |
| Publication | Brouillon, Publié, Archivé ; date, visibilité et ordre |
| Mise à la une | Sélection et ordre sur l’accueil |
| Localisation | Titre, résumé, description, textes alternatifs et champs éditoriaux FR/EN |

Les statuts de réalisation et de publication sont distincts : un projet en développement peut être publié comme tel, mais un brouillon reste privé. Les noms propres et les liens ne sont pas traduits.

### 5.2 Expérience publique

- **PRJ-01 :** catalogue présentant cartes avec nom, statut, catégorie, image disponible, résumé et technologies. La recherche et les filtres par catégorie, statut et technologie peuvent être combinés, réinitialisés et affichent un état vide pertinent.
- **PRJ-02 :** fiche projet indépendante et partageable, avec histoire du projet, rôle personnel, contraintes, décisions, preuves, galerie et liens disponibles. Ne pas afficher de bouton vers un lien fictif ou absent.
- **PRJ-03 :** ne publier que les données autorisées. Pour ADEBOG, obtenir l’accord nécessaire avant de montrer nom, données ou images client non publiques ; utiliser des exemples fictifs séparés et clairement étiquetés. Les jeux de GameHopper Studio peuvent être présentés selon leur progression réelle, sans confusion entre projet prévu et jeu sorti.
- **PRJ-04 :** maintenir les adresses existantes lors d’une modification de titre, ou gérer une redirection explicite. Un projet retiré ne doit plus être accessible à un visiteur.

### 5.3 Gestion privée

- **PRJ-05 :** créer, modifier, prévisualiser et publier un projet. Le propriétaire vérifie les champs requis, les droits sur médias, les liens et les versions linguistiques. Un brouillon n'apparaît dans aucun résultat public.
- **PRJ-06 :** réordonner les projets et ceux à la une, modifier la catégorie et le statut, retirer une publication, archiver. L’archivage conserve les données privées ; une suppression définitive est exceptionnelle et confirmée, sans détruire un fichier réutilisé par un autre contenu.
- **PRJ-07 :** contrôler que les images attendues existent et sont lisibles ; présentation neutre en l’absence de capture. L’ancienne liste de projets fictifs n’est pas reprise dans le catalogue de production.

## 6. Gestion des CV (CV)

- **CV-01** — À l’ouverture et à chaque changement de langue de l’interface, sélectionner automatiquement le CV correspondant. Le visiteur peut choisir l’autre langue de CV sans changer celle du site. L’aperçu, la consultation et le téléchargement ciblent le même PDF et indiquent sa langue réelle.
- **CV-02** — Deux emplacements indépendants, FR et EN, avec au maximum un PDF courant par langue et sa date de mise à jour. Le propriétaire peut téléverser, prévisualiser avant publication, remplacer ou supprimer chaque CV séparément. Aucune traduction automatique.
- **CV-03** — Valider le nouveau PDF avant de remplacer le document courant. En cas d’échec du téléversement ou de la validation, conserver le CV actuel disponible. Après réussite, publier le nouveau fichier sans redéploiement et supprimer l’ancien PDF et son éventuel aperçu. Aucun historique des CV, même privé.
- **CV-04** — Une suppression libère uniquement l’emplacement choisi. Après suppression ou remplacement, les anciennes adresses du PDF et de son aperçu ne doivent plus livrer les anciens fichiers, même au propriétaire.
- **CV-05 :** protéger les PDF et aperçus privés, valider type/taille/contenu, vérifier l’absence d’informations que le propriétaire ne souhaite pas partager. Ne pas publier de CV fictif.
- **CV-06** — Si le CV demandé manque, signaler son indisponibilité et proposer explicitement l’autre langue si elle est disponible. Si les deux emplacements sont vides, afficher un message sans bouton de consultation ni de téléchargement.

## 7. Blog technique (BLG)

### 7.1 Structure d’un article

Titre, adresse stable, résumé, corps Markdown, catégories, image de couverture facultative, auteur (propriétaire), textes alternatifs, version linguistique, date de création/publication/mise à jour, durée estimée de lecture et état de publication.

Exemples : retour d’expérience sur un transfert de club ADEBOG avec données fictives ; résolution d’un problème de maintenance locale ; leçon apprise sur un prototype de jeu ; test d’isolation ou d’accessibilité. Les articles reflètent un travail réellement effectué ou un projet d’apprentissage clairement annoncé, pas des succès inventés.

### 7.2 Fonctionnement

- **BLG-01 :** le propriétaire crée un brouillon FR/EN, écrit en Markdown, prévisualise le rendu, ajoute une catégorie et un visuel facultatif.
- **BLG-02 :** publier, mettre à jour, retirer ou archiver. Le visiteur consulte la liste des articles publiés par date, catégorie ou recherche simple ; un article possède sa page détaillée.
- **BLG-03 :** les formats Markdown usuels (titres, paragraphes, listes, tableaux, liens, code et images autorisées) sont lisibles ; jamais de script exécutable ou contenu HTML dangereux. Le code présenté dans un article est affiché comme texte formaté.
- **BLG-04 :** un article retiré disparaît du catalogue et de la consultation publique directe. Les révisions privées restent accessibles au propriétaire ; gestion des suppressions et médias avec confirmation.
- **BLG-05 :** pas de commentaire, de compte lecteur ni d’envoi automatique. Les sujets publiés ne doivent contenir ni code client privé ni secret, donnée personnelle sensible ou preuve contrefaite.

## 8. Contact (CON)

Informations professionnelles : email choisi, localisation générale, LinkedIn, dépôt public, profils pertinents si disponibles. Le propriétaire édite ces informations depuis l’administration. Un lien email peut ouvrir le client de messagerie ; le site n’envoie pas de messages ni ne collecte de coordonnées de visiteurs dans ce périmètre. Aucune promesse de délai de réponse non tenue. Vérifier les URL avant publication, supprimer les identifiants provisoires.

## 9. Administration (ADM)

Tableau de bord : projets et articles publiés/brouillons, versions de CV courantes, contenus incomplets ou à mettre à jour. Modules : profil et compétences, projets, catégories, CV, articles, paramètres et compte. Le propriétaire accède à la prévisualisation du site pour valider ses changements.

- **ADM-01 :** aucune inscription publique ; authentification du seul propriétaire, récupération sécurisée et déconnexion.
- **ADM-02 :** validation des champs, messages explicites, conservation des modifications selon règle de brouillon, état de publication distinct des modifications non publiées. Rendre clairement visible quelle version est en ligne.
- **ADM-03 :** modifications de contenu, ordre, publication/retrait et remplacement de CV effectifs sans redéploiement. Un contenu mal renseigné n’est pas publié silencieusement.
- **ADM-04 :** hébergement des médias, vérification des fichiers, séparation public/privé, limite de taille, contrôle des références et suppression contrôlée.
- **ADM-05** — Conserver un historique éditorial minimal hors CV. Prévoir les sauvegardes techniques, la récupération d’accès et la restauration du site sans fonction de récupération d’anciens CV dans l’administration.

## 10. Langue, thème et accessibilité

### Langue

FR/EN sur le site public et dans l’administration. Détecter la langue de l’appareil à la première visite si prise en charge ; sinon utiliser l’anglais. Le visiteur et le propriétaire changent la langue via un sélecteur commun. Le choix est enregistré localement. Les textes d’interface, erreurs, libellés, dates, formats et statuts sont localisés ; les identifiants et liens restent stables. Ne pas traduire automatiquement les données ou articles.

Les champs éditoriaux (profil, projets, articles, légendes) ont des variantes linguistiques ; une traduction manquante bloque la publication de cette variante ou est indiquée comme indisponible. Ne pas afficher une fausse version bilingue. Les PDF FR/EN sont deux fichiers distincts. Le référencement et le partage tiennent compte des variantes publiées.

### Apparence

Light, Dark et System. System est le mode initial et reflète les préférences de l’appareil ; le choix utilisateur prévaut et est mémorisé. Le thème s’applique à toutes les pages et à l’administration, impacte couleurs, surfaces, bordures et éléments interactifs, sans altérer les captures, PDF ou images de projets. Éviter le flash d’un thème incorrect au chargement et traduire les libellés du sélecteur.

### Qualité visuelle

Préférer une identité originale, professionnelle et compacte : espacement, typographie, contrastes, hiérarchie des informations. Pages adaptées aux téléphones, navigation au clavier, focus visible, alternatives textuelles, contrôles nommés, aucune information exprimée uniquement par couleur. Vérifier notamment le français et l’anglais sur de petits écrans, et les deux thèmes.

## 11. Modèle fonctionnel des données

| Entité | Utilité |
|---|---|
| Propriétaire | Compte privé et état d’accès |
| Profil / compétence / formation / expérience / contact | Informations de présentation autorisées |
| Projet / traduction / catégorie / technologie | Catalogue et détails des réalisations |
| Média / référence de média | Images, aperçus et fichiers, visibilité et utilisation |
| CV / langue | Un seul PDF courant par langue, sans historique |
| Article / traduction / catégorie | Publication du blog |
| Historique éditorial | Changements significatifs et décisions de publication hors CV |
| Préférences locales | Langue, thème, sans compte public |

Ce modèle est conceptuel. Les relations, persistances et techniques de mise en œuvre seront choisies dans la documentation technique.

## 12. Sécurité et confidentialité

But : seuls les contenus volontairement publiés sont visibles ; seul le propriétaire peut les modifier. Les règles d’accès doivent être contrôlées sur toutes les opérations et ressources, pas seulement dans l’interface.

- Connexion protégée, tentatives abusives limitées, session invalidée après déconnexion ou révocation, procédure de récupération sécurisée.
- Aucun contenu privé, brouillon, version de CV retirée ou média privé accessible par URL devinée, recherche ou cache public. Prévisualisation privée.
- Contrôle des champs, liens et fichiers ; empêcher notamment l’exécution d’un script dissimulé dans un article, un champ de formulaire ou un média.
- Sauvegardes testées ; confirmation des suppressions, contrôle des références de médias.
- Ne jamais mettre de secrets, fichiers clients non autorisés, coordonnées non destinées à la publication ou données de test réelles dans un dépôt public ou dans les échanges avec l’IA.
- Réduire la collecte : pas d’analyse nominative des visiteurs ni de compte lecteur dans la première version. Si des statistiques sont envisagées plus tard, cadrer les données, la finalité et les autorisations nécessaires.

## 13. Critères de recette

Les identifiants REC désignent des scénarios observables. Les blocs P01 à P18 de la roadmap organisent le développement. Un scénario peut dépendre de plusieurs blocs. REC-08a et REC-08b précisent les cas particuliers de REC-08.

La recette est la vérification du produit avant de le considérer prêt : chaque scénario décrit une action observable et le comportement attendu. Il ne s’agit pas de choisir une technologie.

| ID | Scénario | Résultat attendu |
|---|---|---|
| REC-01 | Visiteur arrive sur l’accueil | Nom, spécialité, projets et contact accessibles rapidement |
| REC-02 | Catalogue avec filtres combinés et réinitialisation | Résultats corrects, état vide prévu, retour à la liste |
| REC-03 | Projet sans lien ou image | Aucun bouton vide ni image cassée ; statut réel visible |
| REC-04 | Ouvrir un projet et partager son adresse | Fiche précise accessible, brouillon privé |
| REC-05 | Propriétaire crée puis met un projet à la une | Publication visible sans redéploiement ; ordre correct |
| REC-06 | Retirer un projet publié, consulter son adresse | Disparition publique et accès direct refusé |
| REC-07 | Ouvrir en FR, choisir le PDF EN, puis changer la langue du site dans les deux sens | Le choix manuel conserve l’interface FR. Chaque bascule du site resélectionne le CV correspondant. Aperçu, consultation et téléchargement concordent |
| REC-08 | Remplacer le CV FR, puis le supprimer | EN reste intact. Les anciens fichiers et aperçus sont supprimés, leurs URL ne les servent plus et le propriétaire ne dispose d’aucun historique |
| REC-08a | Interrompre un téléversement puis soumettre un PDF invalide | Dans les deux cas, les deux CV existants restent inchangés et consultables |
| REC-08b | Ouvrir en FR avec uniquement EN disponible, puis supprimer EN | Le site propose explicitement EN, puis indique qu’aucun CV n’est disponible sans lien inactif |
| REC-09 | Créer article Markdown en brouillon, prévisualiser, publier | Liste et page publique seulement après publication |
| REC-10 | Retirer l'article, essayer ancienne adresse | Article invisible et accès direct refusé |
| REC-11 | Contenu Markdown ou fichier malveillant de test | Script non exécuté, fichier invalide refusé sans altérer les données existantes |
| REC-12 | Visiteur tente d’ouvrir admin, modifier ou téléverser | Opérations refusées ; aucune modification |
| REC-13 | Propriétaire se connecte et se déconnecte | Accès autorisé en session puis refusé après déconnexion |
| REC-14 | Modifier profil/coordonnées | Contenu visible mis à jour, liens provisoires absents |
| REC-15 | Basculer FR→EN→FR sur public et admin | Navigation, textes, erreurs et contenus disponibles dans la langue choisie |
| REC-16 | Traduction manquante | Indisponibilité explicite, pas de traduction inventée |
| REC-17 | Choisir Light/Dark/System puis rouvrir le site | Préférence conservée ; thème System suit l’appareil |
| REC-18 | Vérifier mobile, ordinateur, clavier, contraste | Pas de débordement bloquant ni contrôle inutilisable, thèmes lisibles |
| REC-19 | Supprimer un média encore utilisé | Refus ou résolution explicite des dépendances |
| REC-20 | Restaurer une sauvegarde de test | Contenus, fichiers, versions et état de publication cohérents |

Pour chaque scénario, consigner dans GitHub Projects le résultat observé et les vérifications restantes. Rejouer les scénarios concernés après une modification. Une fuite privée, une modification non autorisée ou une mise en avant de contenu fictif présenté comme réel bloque la mise en ligne.

## 14. Livraison et maintenance

Le propriétaire autorise chaque mise en ligne publique après réussite de la CI. Les exigences fonctionnelles décrivent le produit cible. Chaque livraison expose seulement les fonctions validées à son stade. Avant de publier, vérifier le statut réel des projets, les droits de diffusion, la navigation au clavier et les préférences de langue et de thème.

| Jalon | Accès et conditions de livraison | Vérification |
|---|---|---|
| P07.10 après P07.9 | Prévisualisation HTTPS réservée aux personnes autorisées. Les exemples étiquetés restent privés. | Tester sur téléphone et ordinateur en FR/EN. Refuser les accès anonymes, y compris par URL directe. |
| Après P10 | Première vitrine publique avec profil, catalogue, fiches, CV disponibles et contact. Valider les droits et retirer exemples, brouillons et liens provisoires avant ouverture. | Sans connexion, consulter une réalisation réelle, vérifier les deux langues, les CV et leurs solutions de repli, puis joindre le propriétaire. |
| P11 à P17 | Préproduction privée isolée. Relier le catalogue à l’API et réserver au propriétaire la gestion du profil, des projets, des CV, des médias et du blog. Conserver la vitrine publique indépendante. Les droits applicatifs restent en vigueur. | Vérifier que les modifications de test ne traversent pas les environnements. En P17, valider contenus, sécurité, accessibilité, référencement, performances et continuité des URL. |
| P18 | Mise en production complète après approbation et sauvegarde. | Rejouer les parcours critiques, vérifier les accès privés, démontrer le retour arrière et la restauration isolée des données et médias. |

Dès la première publication, surveiller la disponibilité, vérifier les liens, les statuts et les CV, mettre à jour les dépendances et traiter les incidents. Conserver une procédure de retrait ou de retour arrière pour chaque livraison.

Lors du développement assisté par IA, le développeur réalise une petite tâche à la fois, comprend le besoin, lit et explique les modifications, lance les tests et valide avant intégration. La stack et la roadmap précisent les moyens de livraison. La priorité demeure une vitrine crédible, utile et simple à maintenir.

## 15. Points à confirmer

Identité visuelle finale, informations professionnelles publiques, choix des projets réellement affichables et accord freelance, langues disponibles pour chaque contenu, politique de révision/conservation, limites des fichiers, domaine/hébergement et objectifs mesurables de performance. La complexité moyenne est un objectif du périmètre, pas une garantie de stabilité sans tests.
