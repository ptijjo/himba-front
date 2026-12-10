# Authentification et sessions

## Schéma de fonctionnement

1. `src/store/api/authApi.ts` appelle l'API (`/auth/login`, `/auth/register`, etc.).
2. `src/lib/auth/applyAuthLoginResponse.ts` valide la réponse avec Zod et stocke les deux tokens via `src/lib/auth/tokenStorage.ts`.
3. Les jetons `accessToken` et `refreshToken` résident dans **Expo SecureStore**, **pas Redux**, ni AsyncStorage ni les logs.
4. `src/store/slices/authSlice.ts` contient seulement l'état de session et le profil utile à l'interface.
5. `src/hooks/useAuthHydration.ts` et `src/app/index.tsx` restaurent/redirigent la session au démarrage.
6. `src/store/api/baseApi.ts` injecte l'access token dans `Authorization: Bearer`.

## Expiration et renouvellement

Lors d'un `401`, `baseApi.ts` lance `refreshAccessToken()` (`POST /auth/refresh` avec le refresh token dans le JSON), mutualise les appels concurrents via `refreshPromise`, persiste les nouveaux tokens et rejoue la requête initiale. En cas d'échec, efface les tokens et nettoie l'état `auth` / `hiddenContent`.

**Ne pas** modifier le format de la réponse du endpoint `/auth/refresh` sans ajuster `authTokensSchema`. La rotation des refresh tokens est contrôlée par le backend/Redis.

## Déconnexion

`authApi.ts` essaie d'abord de désenregistrer le token push de l'appareil, appelle `/auth/logout`, puis vide SecureStore, Redux, l'état des contenus masqués et le cache RTK Query. En cas de changement de logique, tester la déconnexion hors ligne et après expiration d'access token.

## Autorisations

L'API distingue les rôles `LISTENER`, `ARTIST`, `ADMIN` et les statuts `ACTIVE`, `RESTRICTED`, `BANNED`. Le Studio est protégé côté interface selon le rôle, **mais les permissions sont contrôlées côté API**. Le rôle artiste est lié à une vérification KYC ; ne pas donner les capacités de publication uniquement sur un drapeau UI local.

## Recette minimale

- Compte non vérifié : inscription, lien de vérification, login refusé si applicable.
- Login correct / mauvais mot de passe / rate limiter.
- Deux requêtes simultanées en `401` : un refresh mutualisé, requêtes rejouées.
- Refresh expiré ou révoqué : retour à la connexion, aucun token résiduel.
- Logout : serveur, push token et store nettoyés.
- Changement de rôle / compte banni : l'API refuse les actions interdites.
