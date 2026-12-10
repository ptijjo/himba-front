# Variables et environnements

## Mobile (`.env.example` existant)

| Variable | Rôle | Sensible ? |
|---|---|---|
| `EXPO_PUBLIC_API_URL` | URL publique HTTP(S) de l'API Himba, défaut local `http://localhost:8989` | Non, publique |
| `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Clé **publishable** Stripe utilisée par le SDK mobile | Non, publique ; garder les environnements cohérents |

`src/constants/api.ts` construit l'adresse pour le LAN / émulateur ; `src/providers/HimbaStripeProvider.tsx` lit la clé Stripe. Une valeur en `EXPO_PUBLIC_*` n'est **pas secrète** : elle se retrouve dans le bundle de l'app. Les secrets Stripe (`sk_*`, `whsec_*`), Hub2, R2 et JWT ne doivent exister **que côté API**.

## EAS (`eas.json` existant)

| Profil | Android | Remarque |
|---|---|---|
| `development` | APK + development client | URL API distante fournie dans la configuration |
| `preview` | APK distribution interne | Tester réellement les paiements et push |
| `production` | AAB (`app-bundle`) | **Configure encore une clé publique Stripe `pk_test`** |

Le dépôt contient `app.json` avec `owner: ptijjo`, `scheme: himba`, package Android `fr.cellulenoire.himba`, bundle iOS homonyme et un `extra.eas.projectId`. Avant transfert d'équipe, convenir du propriétaire des comptes EAS/Expo, Firebase et des stores, ainsi que des signatures Android/iOS.

**Ne pas remplacer silencieusement** `pk_test` par `pk_live` : obtenir validation commerciale, juridique, tests de paiement et de remboursements, configuration correspondante API/backend, conformité des achats de biens numériques aux règles de l'App Store/Google Play.

## Backend (`himba-api`)

L'API utilise un autre `.env` avec notamment `DATABASE_URL`, `REDIS_*`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `CORS_ORIGINS`, configuration Mailjet, Cloudflare R2, Stripe et Hub2. Voir la documentation de passation API pour l'inventaire complet. Aucun de ces secrets n'a à transiter par le dépôt mobile.

## Exemple de mise en place

```powershell
Copy-Item .env.example .env
# Modifier .env manuellement avec l'URL HTTP(S) de l'API et la clé publishable Stripe test
npx expo start
```

Le `.env` réel est ignoré par Git. Éviter les `.env` contenant des identifiants de production dans des captures, tickets ou journaux de build.
