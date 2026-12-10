# Tests et recette fonctionnelle

## Tests automatiques constatés

`jest.config.js` configure `jest-expo`, des tests dans `src/lib`, `src/schemas`, quelques composants et le store. Objectif configuré : **80 %** pour les statements, branches, fonctions et lignes ; `collectCoverageFrom` est restreint à certains dossiers (schemas, lib, slices). Ce seuil **ne signifie pas 80 % de l'application complète**.

```powershell
npm test
npm run test:cov
npm run lint
npx tsc --noEmit
```

Le dépôt contient un dossier `coverage/` versionné ; ces rapports sont des **artefacts historiques**, pas une preuve de l'état du dernier commit. Envisager de retirer les rapports générés du suivi Git et de les archiver en CI plutôt que dans la branche applicative.

`patches/expo-audio+1.1.1.patch` modifie un paquet tiers : l'intégrité de la solution doit être validée après chaque mise à jour Expo/audio.

## Matrice de recette essentielle

| Fonction | Tests à réaliser |
|---|---|
| Authentification | Register, verify e-mail, login, refresh, logout, compte bloqué |
| Catalogue | Chargement, pagination, recherche éventuelle, favoris, follows |
| Audio | Gratuit/payant, lecture, queue, background, lock-screen, casque, cache |
| Studio | Publication titre/album, formats et limites audio/image, suppression |
| KYC | Stripe Connect, return deep link, profil artiste après webhook |
| Paiements | Test Stripe, webhook retardé/dupliqué, achat album si UI disponible |
| Notifications | FCM natif, permission, notifications Actus, badge, logout |
| Signalements | Création, visibilité, notification retour après action modération |
| Réseau | Pas de connexion, latence, expiration JWT/URL, changement de compte |
| Distribution | Installation APK preview, identité package, upgrade versionCode |

**Hub2 mobile :** volontairement non développé et donc **hors de la recette de l'existant** ; une future livraison devra ajouter ses tests propres.

## Conditions de validation

- Exécuter les tests automatisés sur le commit livré et conserver leurs résultats.
- Tester au moins **un Android réel** avec build natif ; ajouter iOS si la plateforme doit être livrée.
- Tester avec une API de préproduction isolée, pas avec les données ou paiements réels du client.
- Reporter tous les écarts vérifiés dans les tickets avec `référence commit`, appareil/OS, étapes, résultat attendu et réel.
