# Installation et démarrage local

## Préparation

1. Installer Git, Node.js/npm compatibles avec Expo SDK 54, Android Studio / Android SDK, Java et un émulateur Android, ou préparer un appareil Android avec débogage USB.
2. Disposer d'une API Himba démarrée, d'une instance PostgreSQL et Redis côté API ; se référer au pack du repository `ptijjo/himba-api`.
3. Obtenir **via un canal sécurisé** les accès aux services utiles (Expo/EAS, Firebase, Stripe test, R2 test). Aucun secret backend ne doit être placé dans le mobile.
4. Cloner le dépôt dans un nouveau dossier.

```powershell
git clone https://github.com/ptijjo/himba-front.git
cd himba-front
Copy-Item .env.example .env
npm ci
```

Le dépôt inclut `patches/expo-audio+1.1.1.patch` ; le `postinstall` applique ce patch. En cas d'échec, vérifier `npm ci`, la version résolue de `expo-audio` et la compatibilité du patch. **Ne pas ignorer silencieusement l'erreur.**

## Configurer le réseau

```dotenv
EXPO_PUBLIC_API_URL=http://localhost:8989
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_REMPLACER_PAR_CLE_PUBLIQUE_DE_TEST
```

- **Android émulateur :** si la valeur est `localhost`, `src/constants/api.ts` vise `10.0.2.2`.
- **Android physique / Expo Go :** si l'hôte Metro est connu et la valeur est loopback, le code utilise son IP LAN. Le mobile et le poste doivent partager un réseau permettant d'atteindre le port API.
- **API distante :** mettre une URL HTTPS accessible à l'appareil (pas le nom d'hôte `db` d'un réseau Docker).
- Vérifier l'API : `GET http://localhost:8989/health` depuis le poste et, si nécessaire, depuis l'appareil.

La variable préfixée `EXPO_PUBLIC_` est **incluse côté client** ; elle ne doit jamais contenir de clé secrète Stripe, de secret webhook, de mot de passe ou de clé privée.

## Exécution

```powershell
npx expo start     # bundler / menu Expo
npm run android    # build natif Android local (SDK/émulateur nécessaires)
npm run web        # vérification partielle de l'interface web
```

La version web ne constitue pas un substitut à Android/iOS : les paiements Stripe natifs y sont indisponibles, et le comportement audio/push diffère. Pour la recette push + lecteur arrière-plan + Stripe, privilégier une **development build** ou un build de prévisualisation.

## Tests et contrôles

```powershell
npm test
npm run test:cov
npm run lint
npx tsc --noEmit
```

Le seuil de couverture Jest est configuré sur une sélection de `src/schemas`, `src/lib`, `src/store/slices`, **pas sur tous les composants/écrans**. La couverture annoncée ne garantit donc pas que les parcours UI ou natifs sont testés.

## Erreurs fréquentes

| Symptôme | Vérification |
|---|---|
| `Network request failed` | API démarre, URL HTTPS/LAN, pare-feu, port `8989`, réseau du téléphone |
| `401` et retour login | Access expiré, refresh, Redis API, réponse `POST /auth/refresh` |
| Réponse rejetée par Zod | Incompatibilité DTO backend / schéma mobile |
| Stripe indisponible | Clé publique de test, API Stripe, build natif, compte marchand/test |
| Pas de push système | Non pris en charge dans Expo Go, permissions, FCM v1, credentials EAS |
| Audio interrompu / boutons verrouillage | Build natif, patch expo-audio, droits audio, tests sur appareil |
| `npm ci` échoue au postinstall | Patch-package, intégrité du lockfile, version expo-audio |

## Installer l'API à côté

Cloner les deux dépôts en dossiers frères :

```text
himba/
├── himba-api/
└── himba-front/
```

Démarrer PostgreSQL et Redis, puis l'API suivant son guide d'installation ; ne pas exécuter de seed sur une base partagée sans comprendre sa réinitialisation de mot de passe admin. Puis démarrer le mobile. Aucun `docker-compose.yml` mobile n'est requis pour un client Expo en développement.
