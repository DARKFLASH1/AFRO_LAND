# Plan de reprise et de correction — AFRO_LAND

> Document de pilotage de la reprise. Cocher les tâches au fur et à mesure et noter les décisions ou résultats importants dans la section « Journal de progression ».

## 1. Vision et décisions confirmées

- [x] Public visé : grand public, voyageurs, élèves et étudiants.
- [x] Plateforme prioritaire : Android.
- [x] Langue de lancement : français.
- [x] Priorités produit : fiabilité du contenu, identité visuelle et exploration par la carte.
- [x] Fonctions de lancement : carte, fiches pays, recherche et favoris.
- [x] Identité visuelle : conserver le noir et or, puis l’harmoniser.
- [x] Contrainte de réalisation : travail individuel, outils et hébergement gratuits.
- [x] Objectif : application vitrine pour attirer des utilisateurs.
- [x] Canal de découverte/lancement : page web de présentation et téléchargement direct de l’APK.
- [x] L’IA propose des modifications sourcées; validation humaine avant publication.
- [x] Niveau de contenu : fiches riches pour les 54 pays.

## 2. Règles de travail

1. Corriger d’abord les parcours qui bloquent ou induisent l’utilisateur en erreur.
2. Garder les fiches consultables même si le service d’IA ou Internet est indisponible.
3. Associer une source et une date aux informations factuelles qui peuvent évoluer.
4. Ne jamais intégrer une clé secrète d’API dans l’application Android.
5. Vérifier les changements par un build et des tests ciblés avant de marquer une étape terminée.
6. Mettre à jour ce document à chaque jalon : cocher les tâches finies et consigner les résultats utiles.

## 3. État initial observé

- Application Ionic 8 / Angular 20 / Capacitor 7, avec une cible Android et une carte Leaflet.
- Données pays principalement intégrées directement dans `src/app/pays/pays.page.ts`.
- Favoris conservés dans `localStorage`.
- Fonds de carte chargés depuis un service externe; frontières GeoJSON embarquées localement.
- La fiche pays lit l’identifiant de route une seule fois dans `ngOnInit`, ce qui peut conserver l’ancienne fiche lors d’un changement de pays sans recréer le composant.
- Les favoris ne sont pas initialisés à partir du stockage dans la fiche et leur page peut ne pas se rafraîchir au retour.
- La sélection de questions du quiz utilise un tri avec `Math.random() - 0.5`.
- Les tests existants vérifient principalement la création des composants.
- Le README est presque vide. `PLAN-DEMO-WEB.md` et `PLAN-DEPLOIEMENT.md` sont présents mais non suivis par Git à l’état initial.
- Build de production non vérifié lors de l’analyse; les dépendances locales n’étaient pas installées.
- L’entrée `/` redirige vers `/accueil`; cette page affiche un écran d’attente de trois secondes avant d’envoyer vers `/home`.
- `/home` met actuellement en avant les régions, la carte et le quiz. Le quiz apparaît donc dans l’accueil malgré le périmètre de lancement retenu qui privilégie carte, fiches, recherche et favoris.
- L’identité visuelle est hétérogène : `/home` utilise des variables noir/or, tandis que `/accueil` a un fond blanc et des accents violets; le thème Ionic principal utilise encore du bleu.
- Les noms de certains fichiers d’icône ne correspondent pas à leur format détecté (`resources/icon.png` et `src/assets/images/icon.png` sont reconnus comme AVIF; `src/assets/icons/icon-512.webp` comme PNG). Il faudra vérifier les fichiers avant de les utiliser pour les livrables Android.

## 4. Déroulement de la correction

### Phase 0 — Cadrage du lancement

- [x] Confirmer le contenu minimum des fiches au lancement : fiches riches pour les 54 pays.
- [x] Confirmer le processus de validation des informations préparées par l’IA : propositions sourcées validées manuellement.
- [x] Décider du canal de présentation : page web avec téléchargement direct de l’APK.
- [x] Inventorier logo, icônes, couleurs et visuels existants; relever les incohérences de formats et de thème.
- [x] Définir les parcours prioritaires : ouvrir la carte, trouver un pays, consulter sa fiche, l’ajouter aux favoris.
- [x] Définir les critères de réussite de la première version Android.

**Critères de sortie :** périmètre de lancement approuvé, décisions éditoriales consignées, parcours prioritaires connus.

**Critères de réussite du lancement :** une page de présentation permet de comprendre le projet et de télécharger l’APK; l’application Android en français permet d’explorer les 54 fiches riches via carte et recherche, puis de gérer ses favoris; les modifications de données proposées par l’IA sont sourcées et validées manuellement avant publication.

#### Résultats de cadrage déjà établis

- Parcours principal : **ouvrir la carte ou la recherche → choisir un pays → lire sa fiche → l’ajouter aux favoris**.
- L’écran d’attente de trois secondes et la place actuelle du quiz devront être réévalués pendant la correction de l’accueil; le quiz n’est pas une fonction prioritaire du lancement confirmé.
- Le noir et or est la direction retenue, mais l’inventaire confirme qu’il faut harmoniser l’écran d’attente, l’accueil et les couleurs globales.
- Les formats réels des icônes devront être vérifiés avant la génération des ressources Android.
- L’IA préparera des propositions de modifications accompagnées de sources; aucune modification ne sera publiée sans validation humaine.
- Les fiches de lancement seront riches et couvriront les 54 pays.
- Le canal prévu est une page web de présentation avec téléchargement direct de l’APK.

### Phase 1 — Corriger les parcours existants

#### Fiches pays

- [x] Réagir aux changements de paramètre de route afin que la fiche affichée corresponde toujours au pays choisi.
- [x] Supprimer le délai artificiel de chargement.
- [x] Ajouter un état « pays introuvable » avec un chemin de retour vers l’exploration (état existant conservé).
- [x] Vérifier que les images, sections et champs facultatifs ont un affichage de repli cohérent.

#### Favoris

- [x] Initialiser l’état du bouton favori depuis le stockage à l’ouverture d’une fiche.
- [x] Centraliser lecture, ajout et suppression dans un service partagé.
- [x] Rafraîchir l’écran des favoris quand l’utilisateur y revient.
- [x] Gérer un stockage absent, invalide ou mal formé sans faire planter l’écran.

#### Carte et partage

- [x] Afficher un message si le GeoJSON ou les tuiles ne se chargent pas.
- [x] Expliquer clairement la dépendance réseau des fonds de carte.
- [x] Rendre les erreurs de géolocalisation compréhensibles et visibles.
- [x] Vérifier les destinations de chaque pays et documenter les zones sans fiche.
- [x] Gérer l’échec du partage et de la copie dans le presse-papiers.
- [x] Supprimer le contenu de partage calculé mais inutilisé.

**Critères de sortie :** les parcours prioritaires fonctionnent, les erreurs ont un état visible, aucun pays choisi ne laisse une ancienne fiche affichée.

**Vérification de la carte :** 56 entités GeoJSON ont été comparées au routage; 55 noms disposent d’une correspondance vers une fiche existante. La 56e entité est La Réunion, qui n’a pas de fiche pays dans le périmètre retenu; un message explicatif est affiché au clic au lieu d’ouvrir une route invalide.

**Images de repli :** les anciens chemins de repli n’existaient pas dans les assets. Un visuel noir et or est maintenant utilisé pour les fiches, galeries et favoris lorsque l’image est absente ou illisible.

**Couverture du référentiel :** 54 fiches distinctes, 54 identifiants de recherche et 54 entrées de régions correspondent désormais. Le Soudan du Sud a été ajouté à la région Est. Les chemins d’images des cinq pages régionales ont été contrôlés et corrigés lorsqu’ils ne correspondaient à aucun fichier.

**Références d’images des fiches :** le contrôle des 54 champs `drapeaux` a trouvé quatre chemins inexistants; ils ont été corrigés pour Djibouti, l’Érythrée, l’Éthiopie et la Somalie.

### Phase 2 — Structurer et fiabiliser les données

- [x] Définir un modèle TypeScript strict pour les données d’un pays.
- [x] Déplacer les fiches hors du composant de page vers des données structurées.
- [x] Normaliser et contrôler les identifiants employés par la carte, la recherche, les régions et les fiches.
- [ ] Ajouter source et date de vérification aux données factuelles retenues.
- [ ] Indiquer l’année de référence des populations et autres valeurs évolutives.
- [ ] Marquer les données inconnues ou approximatives sans inventer de valeur.
- [x] Vérifier la couverture des pays et repérer les entrées en double ou sans fiche.
- [x] Contrôler l’existence des images référencées.

**Critères de sortie :** les données passent les contrôles de structure; chaque entrée accessible mène à une fiche cohérente et les sources sont identifiables.

### Phase 3 — Préparer l’intégration de l’IA

- [ ] Définir les informations que l’IA est autorisée à rechercher et proposer.
- [ ] Définir le format d’une proposition : pays, champ, valeur, source, date, confiance et justification.
- [ ] Définir le traitement des sources absentes, contradictoires ou anciennes.
- [ ] Prototyper un flux de propositions vérifiables avant toute publication automatique.
- [ ] Choisir un service d’API et vérifier ses quotas, conditions, coûts et modalités de conservation des données.
- [ ] Placer les identifiants secrets côté serveur ou dans un service protégé; jamais dans le bundle Android.
- [ ] Définir le comportement si l’API est indisponible ou dépasse son quota.
- [ ] Conserver une version locale validée des fiches pour l’usage normal de l’application.
- [ ] Ajouter une trace des modifications et de leur date de publication.

**Critères de sortie :** l’IA ne peut pas rendre les fiches indisponibles; chaque mise à jour est traçable; le mode de validation est approuvé.

### Phase 4 — Harmoniser l’expérience et l’identité noir et or

- [ ] Définir les couleurs, contrastes, typographies, tailles et styles de composants partagés.
- [ ] Clarifier l’accueil et l’accès direct à la carte et à la recherche.
- [ ] Harmoniser l’apparence des régions, fiches, favoris et contrôles de navigation.
- [ ] Ajouter des états vides pour aucun résultat et aucun favori.
- [ ] Améliorer les états de chargement et d’erreur.
- [ ] Vérifier les textes et contrôles sur petits écrans Android.
- [ ] Vérifier que les zones tactiles sont confortables et que les contrastes restent lisibles.
- [ ] Contrôler les images manquantes et les textes alternatifs.

**Critères de sortie :** interface cohérente en noir et or, parcours compréhensibles sur téléphone, états vides et erreurs présentés proprement.

### Phase 5 — Tests et qualité technique

- [ ] Ajouter des tests de recherche avec et sans accents.
- [ ] Tester le changement d’un pays à un autre dans la même page.
- [ ] Tester l’ajout, le chargement et la suppression d’un favori.
- [ ] Tester un identifiant pays inconnu.
- [ ] Tester les correspondances carte → fiche pour tous les pays inclus.
- [ ] Tester les erreurs de chargement GeoJSON, d’API et de géolocalisation.
- [ ] Tester le quiz si celui-ci est conservé dans le périmètre de lancement.
- [ ] Exécuter le lint et le build de production.
- [ ] Corriger les erreurs et avertissements bloquants du build.
- [ ] Vérifier les ressources et icônes dans la version de production.

**Critères de sortie :** build Android de production réussi et tests des parcours prioritaires verts.

### Phase 6 — Préparer la vitrine et publier

- [x] Compléter le README : présentation, fonctions, prérequis, commandes, limites et état actuel des sources.
- [ ] Décider si les deux plans de déploiement présents doivent être conservés et suivis par Git.
- [ ] Préparer des captures réelles de la carte, d’une fiche et de la recherche.
- [ ] Vérifier le nom, l’icône et les informations de l’application Android.
- [ ] Vérifier les permissions Android demandées, notamment la géolocalisation.
- [ ] Préparer une politique de confidentialité correspondant réellement aux fonctions utilisées.
- [ ] Vérifier l’application sur un appareil Android ou un émulateur, notamment tactile, navigation, carte et partage.
- [ ] Publier la page vitrine ou la version Android selon le périmètre approuvé.
- [ ] Noter les retours d’utilisateurs et prioriser les corrections suivantes.

**Critères de sortie :** documentation et captures prêtes, version de production vérifiée, parcours d’installation ou de découverte communiqué.

## 5. Priorités et dépendances

| Ordre | Chantier | Dépend de | Importance |
|---|---|---|---|
| 1 | Cadrage du lancement | — | Bloquant pour le périmètre |
| 2 | Fiches et favoris | Cadrage | Haute |
| 3 | Modèle et contrôle des données | Contenu minimum décidé | Haute |
| 4 | Carte et exploration | Référentiel pays cohérent | Haute |
| 5 | Flux IA | Sources, validation et hébergement décidés | Haute, mais après sécurisation des données |
| 6 | Design noir et or | Parcours stabilisés | Haute |
| 7 | Tests et build | Corrections intégrées | Bloquant avant publication |
| 8 | Vitrine et publication | Build validé | Dernier jalon |

## 6. Risques à suivre

- **Réponses incorrectes de l’IA :** exiger une source, une date et une validation éditoriale avant publication.
- **Clé d’API exposée :** garder les secrets hors de l’application mobile.
- **Service gratuit limité ou indisponible :** faire fonctionner les fiches locales sans dépendance à l’IA.
- **Données périmées :** afficher leur date de référence et planifier leur revue.
- **Carte sans réseau :** expliquer la limitation et proposer un état lisible.
- **Désaccord sur les frontières ou appellations :** établir une règle éditoriale et citer les sources retenues.
- **Périmètre trop large pour une personne :** livrer d’abord carte, fiches, recherche et favoris; traiter les extensions ensuite.

## 7. Journal de progression

**État courant :** phase 0 terminée; phase 1 terminée avec build de production réussi; phase 2 en cours. La structure et la couverture des 54 pays sont contrôlées. La vérification factuelle, les sources et les dates de référence restent à établir avant de déclarer les données fiables.

| Date | Phase / tâche | Changement ou décision | Vérification / résultat |
|---|---|---|---|
| 2026-12-23 | Création du plan | Document de suivi ajouté à la racine du projet | À compléter pendant la reprise |
| 2026-12-23 | Phase 0 — inventaire | Parcours d’entrée, accueil, thème et fichiers d’icône inspectés | Parcours prioritaire confirmé; incohérences de thème et formats d’icônes relevées |
| 2026-12-23 | Phase 0 — décisions | IA en mode proposition sourcée avec validation; fiches riches pour 54 pays; page web et APK | Cadrage fonctionnel terminé; corrections fonctionnelles démarrent |
| 2026-12-23 | Phase 1 — fiches et favoris | Écoute des changements de route, suppression du délai, service de favoris, rafraîchissement au retour | Build de production réussi |
| 2026-12-23 | Phase 1 — carte et partage | Messages d’erreur GeoJSON/tuiles, indication de connexion, retours de géolocalisation, garde sur les zones sans fiche | Build de production réussi; comparaison GeoJSON/routes : 55 correspondances, La Réunion sans fiche |
| 2026-12-23 | Phase 1 — images | Ajout d’un visuel noir et or et remplacement des chemins de repli inexistants | Build de production réussi |
| 2026-12-23 | Phase 2 — modèle et couverture | Fiches extraites dans `src/app/data/pays.data.ts`, typées; doublon Angola retiré; Soudan du Sud ajouté à la page Est | 54 fiches, 54 entrées régionales et 54 identifiants de recherche; chemins d’images régionaux présents |
| 2026-12-23 | Phase 2 — ressources pays | Vérification et correction des chemins d’images des fiches | 54 images référencées, aucune ressource manquante après correction |
| 2026-12-23 | Vérification intermédiaire | Build production et contrôle de formatage après corrections de données | Build réussi; `git diff --check` sans erreur |
| 2026-12-23 | Documentation | README réécrit en français avec installation, build, fonctionnalités, structure et limites constatées | `git diff --check` sans erreur; à committer avec les corrections |
