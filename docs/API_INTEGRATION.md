# Intégration Himba API ↔ Himba Mobile

**Dépôts :**
- API : https://github.com/ptijjo/himba-api — `main` `1adae076455b93a7a60bfd86cf2f2547d877d120`.
- Mobile : https://github.com/ptijjo/himba-front — `main` `aa6c6d505003d2148d4c852046a8bbc6577f5cb4`.

Cette page décrit les correspondances **constatées dans le code** et les écarts connus. Elle ne constitue pas une attestation de recette sur appareil ni en production.

## Connexion réseau

Le mobile configure `EXPO_PUBLIC_API_URL` et `src/constants/api.ts`. Les appels passent par `src/store/api/baseApi.ts` avec `Authorization: Bearer <accessToken>` ; le backend attend ce header (`JwtStrategy`). Un `401` déclenche une tentative unique de refresh mutualisé, puis la relance de l'appel. La gestion des erreurs et le parsing Zod se trouvent respectivement dans `src/lib/errors` et `src/schemas`.

## Correspondance des routes

| Fonction | Client mobile | Backend NestJS |
|---|---|---|
| Inscription / connexion | `src/store/api/authApi.ts` | `/auth/register`, `/auth/login`, `/auth/verify-email` |
| Refresh / déconnexion | `baseApi.ts`, `refreshAccessToken.ts` | `/auth/refresh`, `/auth/logout` |
| Profil | `usersApi.ts`, `authApi.ts` | `/users/me`, `/users/:id/public` |
| Catalogue / genres | `tracksApi.ts` | `/tracks`, `/tracks/genres`, `/tracks/:id` |
| Écoute / téléchargement | `tracksApi.ts`, `playTrackCore.ts` | `/tracks/:id/stream`, `/tracks/:id/download` |
| Album | `albumsApi.ts` | `/albums`, `/albums/:id` |
| Playlists / favoris / follows | `libraryApi.ts`, écrans bibliothèque | `/library/*`, `/playlists/*` |
| Suivi des lectures | `tracksApi.ts` | `/plays` |
| Suggestions | `tracksApi.ts` | `/recommendations` |
| Profil artiste / KYC Stripe | `artistsApi.ts`, `useArtistStripeOnboarding.ts` | `/artists/me`, `/artists/become`, `/artists/me/stripe/onboarding-link` |
| Achat Stripe | `paymentsApi.ts`, `usePurchaseTrack.ts` | `/payments/tracks/:id/intent`, `/payments/albums/:id/intent`, `/webhooks/stripe` |
| Historique achats | `paymentsApi.ts` | `/payments/purchases` |
| Notifications | `notificationsApi.ts`, hooks Push | `/devices/push-token`, `/notifications/*` |
| Signalement | `reportsApi.ts`, `ReportModal.tsx` | `/reports` |

Les noms exacts d'éventuels DTO, schémas de pagination et statuts sont à vérifier dans les contrôleurs API et `src/schemas` avant évolution de routes.

## Parcours Stripe de bout en bout

```mermaid
sequenceDiagram
  participant U as Auditeur
  participant M as Mobile
  participant A as API Nest
  participant S as Stripe
  U->>M: Acheter un titre
  M->>A: POST /payments/tracks/:id/intent (Bearer)
  A->>S: Création PaymentIntent
  A-->>M: clientSecret
  M->>S: initPaymentSheet / presentPaymentSheet
  S-->>M: Résultat UI
  S->>A: POST /webhooks/stripe signé
  A->>A: Enregistrer Purchase et droits
  M->>A: GET /tracks/:id/stream (polling temporaire)
  A-->>M: URL signée (si achat confirmé)
  M->>U: Lecture audio
```

Ne jamais enregistrer un achat simplement parce que la feuille Stripe s'est fermée avec succès : la **confirmation autoritative est le webhook** traité par l'API. `usePurchaseTrack.ts` prévoit jusqu'à 8 tentatives espacées de 750 ms pour retrouver l'accès (paramètres de la version auditée).

## Parcours artiste

Le mobile demande un lien Stripe Connect via `/artists/me/stripe/onboarding-link`, ouvre le navigateur, puis recharge `/artists/me` et `/users/me` après retour. Le backend peut aussi gérer le **KYC manuel** (documents / approbation par modérateur), mais sa disponibilité dans l'interface mobile **n'est pas démontrée** par les routes RTK Query examinées ; ne pas l'annoncer comme écran fini sans recette.

## Écart fonctionnel connu et intentionnel : Hub2

L'API expose des endpoints de paiement Hub2 Mobile Money (intents, pay, authenticate et webhook). **Le propriétaire du projet confirme que Hub2 n'est pas encore implémenté dans le frontend mobile.** Ce n'est pas un bug de synchronisation des deux dépôts : c'est une évolution produit à planifier séparément, en sandbox avant activation.

## Notifications et push

Le mobile récupère un token Expo et l'envoie à `POST /devices/push-token` après authentification. Le backend stocke les tokens et envoie des push via Expo ; le mobile interroge également `/notifications` toutes les 8 secondes pendant une session active, actualise la liste Actus et peut afficher une notification locale. Le fonctionnement système Android suppose les credentials FCM v1 corrects.

## Points de synchronisation futurs

- Versionner explicitement les changements de contrat et mettre à jour les schémas Zod en même temps que les DTO NestJS.
- Valider les `403` métier (achat requis) et distinguer des `401` de session.
- Tester expiration URL signée, fin de refresh, changement de rôle ARTIST après KYC, idempotence webhook.
- Revoir intégration des achats d'actifs numériques selon les règles de distribution Apple / Google avant commercialisation.
