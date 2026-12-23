# AFRO_LAND

**Explorer les pays d’Afrique à travers une carte interactive et des fiches pays.**

AFRO_LAND est une application Android en français, construite avec Ionic, Angular et Capacitor. Elle s’adresse au grand public, aux voyageurs et aux personnes qui souhaitent découvrir la géographie, les cultures et les pays africains.

## Fonctionnalités

- Carte interactive de l’Afrique avec navigation vers les fiches pays.
- Recherche de pays, y compris sans saisir les accents.
- Fiches détaillées avec informations générales, géographie, histoire, culture, économie et sites remarquables.
- Favoris enregistrés sur l’appareil.
- Géolocalisation facultative.
- Quiz de découverte.

Les données pays sont embarquées dans l’application. Les fonds cartographiques nécessitent une connexion Internet; les fiches et les frontières GeoJSON sont fournies localement.

## État du projet

Le référentiel contient 54 fiches pays et les identifiants de la recherche et des pages régionales ont été alignés. La validation des informations factuelles, l’ajout des sources et des dates de référence sont encore en cours. Les mises à jour assistées par IA ne sont pas encore intégrées : le fonctionnement prévu est de proposer des changements sourcés à valider avant publication.

## Technologies

- Ionic 8 et Angular 20
- TypeScript
- Capacitor 7 pour Android
- Leaflet et GeoJSON local pour la carte

## Prérequis

- Node.js compatible avec Angular 20 (Node 20 ou 22 recommandé)
- npm
- Android Studio et le SDK Android pour compiler et installer l’application Android

## Installation et développement

```bash
npm ci
npm start
```

L’application de développement est servie par Angular CLI. La carte utilise un fond externe et a donc besoin d’Internet pour afficher ses tuiles.

## Build web

```bash
npm run build -- --configuration production
```

Les fichiers statiques sont générés dans `www/`.

## Build Android

```bash
npm run build -- --configuration production
npx cap sync android
cd android
./gradlew assembleDebug
```

L’APK de débogage est généré à l’emplacement :

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## Structure principale

- `src/app/carte/` : carte Leaflet et géolocalisation.
- `src/app/data/pays.data.ts` : données structurées des pays.
- `src/app/pays/` : affichage des fiches pays.
- `src/app/afrique/` et `src/app/afr-*/` : recherche et navigation par région.
- `src/app/services/favorites.service.ts` : gestion des favoris locaux.
- `src/assets/africa.geojson` : frontières utilisées par la carte.
- `PLAN-REPRISE-AFRO-LAND.md` : plan et suivi des corrections.

## Confidentialité et limites actuelles

- Les favoris sont stockés localement sur l’appareil; aucun compte n’est requis.
- La géolocalisation est facultative et n’est utilisée qu’à la demande de l’utilisateur.
- Les tuiles de carte sont chargées depuis un service externe et ne sont pas disponibles hors connexion.
- Les fiches sont intégrées à l’application; elles ne sont pas encore mises à jour par une API.
- Les données doivent encore recevoir des sources et des dates de vérification avant d’être présentées comme entièrement validées.
