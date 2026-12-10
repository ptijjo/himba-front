# Navigation et écrans

Le routage est fondé sur les fichiers dans `src/app` avec **Expo Router**. Certaines routes dans le groupe d'onglets sont masquées de la barre via `href: null` mais restent accessibles par navigation interne.

## Groupes de routes

| Fichier / groupe | Rôle |
|---|---|
| `src/app/_layout.tsx` | Root providers, SplashScreen, hooks transversaux |
| `src/app/index.tsx` | Redirection après hydratation session |
| `src/app/(auth)/login.tsx` | Connexion |
| `src/app/(auth)/register.tsx` | Inscription |
| `src/app/(auth)/forgot-password.tsx` | Mot de passe oublié |
| `src/app/(app)/_layout.tsx` | Protection des pages privées |
| `src/app/(app)/artist/kyc.tsx` | Deep link de retour KYC Stripe |

## Barre principale (4 entrées)

| Intitulé utilisateur | Route / fichier | Contenu |
|---|---|---|
| Accueil | `(tabs)/index.tsx` | « Pour toi », « Suivis », « Explorer », nouveautés, recommandations |
| Ma musique | `(tabs)/bibliotheque.tsx` | Favoris, playlists, albums aimés, artistes suivis |
| Actus | `(tabs)/explore.tsx` | Notifications et actions de lecture/suppression |
| Profil | `(tabs)/profile.tsx` | Compte, devenir artiste, KYC, réglages, entrée Studio |

Les onglets sont définis dans `src/app/(app)/(tabs)/_layout.tsx` et rendus via `src/components/navigation/HimbaTabBar.tsx`.

## Écrans supplémentaires

| Route / fichier | Objet |
|---|---|
| `studio.tsx` | Publier un titre ou un album ; visible selon statut artiste |
| `artist/[id].tsx` | Profil artiste |
| `album/[id].tsx` | Détail album |
| `playlist/[id].tsx` | Détail playlist |
| `user/[id].tsx` | Profil public utilisateur |
| `edit-track/[id].tsx` | Modifier un titre |
| `edit-album/[id].tsx` | Modifier un album |
| `purchases.tsx` | Mes achats |
| `favorites.tsx`, `library-albums.tsx`, `library-artists.tsx` | Sous-vues bibliothèque |
| `home.tsx`, `library.tsx` | Routes internes / alternatives masquées de la barre |

## Parcours clés

1. **Nouveau compte :** `register` → vérification d'e-mail côté API → `login` → Accueil.
2. **Auditeur :** Accueil → titre → lecteur (mini-player / player) → favoris, playlist ou achat si payant.
3. **Artiste :** Profil → demande artiste → validation KYC Stripe → retour `himba://artist/kyc` → profil actualisé → Studio.
4. **Notifications :** réception push / polling → Actus ou profil artiste/utilisateur.

### Deep links

Le schéma d'URL app est `himba` (`app.json`). Le backend fournit des pages de retour KYC vers `himba://artist/kyc` ; le PaymentSheet utilise `himba://stripe-redirect`. Tester les deux sur un vrai build natif, notamment après fermeture de l'application.
