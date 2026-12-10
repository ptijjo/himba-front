# Himba — Application mobile (React Native / Expo)

**Documentation de passation technique — 10 décembre 2026**  
**Dépôt mobile :** https://github.com/ptijjo/himba-front  
**Branche auditée :** `main` — commit `aa6c6d505003d2148d4c852046a8bbc6577f5cb4`  
**API associée :** https://github.com/ptijjo/himba-api — branche `main`, commit `1adae076455b93a7a60bfd86cf2f2547d877d120`  
**Application :** Himba `1.0.25` (`app.json`) ; Android `versionCode: 27`.

> Documentation fondée sur une lecture statique des deux dépôts. Les builds, tests et parcours réels n'ont **pas été exécutés** pendant cet audit. Les états « prêt » ou « en production » doivent être confirmés sur appareils et auprès des responsables des services externes.

## Objectif fonctionnel

Himba est une application de découverte, streaming et vente de musique. Un auditeur peut parcourir un catalogue, écouter les titres accessibles, suivre des artistes, gérer sa bibliothèque, ses favoris, ses playlists et ses notifications. Un artiste peut demander une vérification d'identité puis gérer ses publications de morceaux et albums via le Studio. Un parcours d'achat Stripe débloque la lecture des titres payants. Une administration/modération distincte utilise des endpoints backend : **le présent dépôt mobile n'est pas le back-office administrateur**.

## Stack réelle

| Couche | Solution |
|---|---|
| Exécution | Expo SDK 54, React Native 0.81.5, React 19.1, TypeScript ~5.9 |
| Navigation | Expo Router 6, navigation par groupes et onglets |
| État / réseau | Redux Toolkit, RTK Query, `fetchBaseQuery` |
| Contrats réseau | Schémas Zod dans `src/schemas` |
| Session | JWT Bearer, access/refresh dans `expo-secure-store` |
| Audio | `expo-audio` (patch `patches/expo-audio+1.1.1.patch`), `expo-file-system` |
| Paiement mobile | `@stripe/stripe-react-native` et PaymentSheet |
| Push | `expo-notifications`, Expo Push, Firebase Cloud Messaging Android |
| Styles | NativeWind 4 / Tailwind 3, design tokens maison |
| Tests | Jest / jest-expo, objectif de couverture 80 % configuré |
| Distribution | Expo Application Services (EAS), profils `development`, `preview`, `production` |

## Démarrage rapide (poste de développement)

Prérequis : Git, Node.js/npm compatibles avec Expo SDK 54, Android Studio + Android SDK et émulateur **ou** appareil Android de test ; accès au backend Himba pour les scénarios connectés.

```powershell
# Nouveau dossier de travail ; ne pas réutiliser les anciens .env ni caches
 git clone https://github.com/ptijjo/himba-front.git
 cd himba-front
 Copy-Item .env.example .env
 npm ci
 npx expo start
```

Configurer d'abord `EXPO_PUBLIC_API_URL` dans `.env` : par défaut `http://localhost:8989`. Le code `src/constants/api.ts` convertit automatiquement une URL loopback en `http://10.0.2.2:8989` pour un émulateur Android, ou utilise l'hôte Metro sur le réseau local pour un appareil physique **quand l'adresse Metro est détectable**. Avec un serveur distant, renseigner l'URL HTTPS réelle. Vérifier `GET /health` sur l'API.

**Important :** Expo Go ne représente pas un test suffisant pour les fonctionnalités natives, en particulier le push, Stripe et l'audio en arrière-plan. Utiliser une **development build** pour la recette mobile réelle. `npm run android` lance `expo run:android` et nécessite la chaîne Android installée.

```powershell
npm run android      # build et exécution native Android
npm test             # tests Jest
npm run test:cov     # couverture sur le périmètre défini dans jest.config.js
npm run lint         # expo lint
```

La commande `npm ci` lance `postinstall` → `patch-package` : **ne pas supprimer le patch `expo-audio+1.1.1.patch`** sans valider le lecteur et les commandes de l'écran verrouillé.

## Cartographie des documents

1. [INSTALLATION.md](docs/INSTALLATION.md) — environnement Android, configuration et commandes.
2. [ARCHITECTURE.md](docs/ARCHITECTURE.md) — composants, providers, store, flux.
3. [NAVIGATION.md](docs/NAVIGATION.md) — arborescence et écrans.
4. [ENVIRONMENT.md](docs/ENVIRONMENT.md) — configuration mobile / EAS / backend.
5. [API_INTEGRATION.md](docs/API_INTEGRATION.md) — contrat entre deux dépôts et parcours.
6. [AUTHENTICATION.md](docs/AUTHENTICATION.md) — tokens, réhydratation, logout.
7. [AUDIO.md](docs/AUDIO.md) — streaming, cache, lecture et incidents.
8. [PAYMENTS_KYC.md](docs/PAYMENTS_KYC.md) — Stripe, KYC, Hub2 volontairement absent du mobile.
9. [PUSH_NOTIFICATIONS.md](docs/PUSH_NOTIFICATIONS.md) — enregistrement et réception des push.
10. [BUILD_RELEASE.md](docs/BUILD_RELEASE.md) — EAS et gestion des releases.
11. [TESTING.md](docs/TESTING.md) — tests et recettes prioritaires.
12. [SECURITY.md](docs/SECURITY.md) — sécurité, credentials exposés, confidentialité.
13. [HANDOVER.md](docs/HANDOVER.md) — checklist de passation et décisions ouvertes.

À conserver **sans les remplacer** : `docs/PUSH_FCM.md`, `docs/README-LEGAL.md` et autres documents juridiques existants, ainsi que `.env.example`, `app.json`, `eas.json` et les fichiers natifs de configuration. Le présent pack fournit de la **documentation**, pas une mise à jour automatique de code.

## Ordre conseillé pour le repreneur

Lire `SECURITY.md` et résoudre la gestion des credentials → démarrer l'API → cloner et exécuter le mobile → tester login et catalogue → tester audio → push et Stripe en bac à sable → vérifier build natif EAS → faire valider les parcours fonctionnels et juridiques. Pour le lancement en production, suivre `BUILD_RELEASE.md` et la checklist finale dans `HANDOVER.md`.
