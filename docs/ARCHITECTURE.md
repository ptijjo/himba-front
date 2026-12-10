# Architecture technique de Himba Mobile

## Organisation générale

```text
src/
├── app/                  # Expo Router : routes et layouts
│   ├── (auth)/           # Connexion, inscription, mot de passe oublié
│   └── (app)/            # Espace authentifié et onglets
├── components/           # UI réutilisable : player, studio, modales, etc.
├── constants/            # Theme, URL API et constantes affichage
├── hooks/                # Parcours métier / effets transversaux
├── lib/                  # Auth, audio, notifications, navigation, erreurs
├── providers/            # AudioPlayer, Stripe, Toast
├── schemas/              # Validation des entrées/sorties réseau via Zod
├── store/
│   ├── api/              # RTK Query : endpoints par domaine
│   └── slices/           # Etat local auth, player, masquage de contenus
└── global.css            # Styles NativeWind
assets/                    # Icônes, logos, splash
patches/                   # Patch expo-audio
app.json                   # Capacités et identité Expo
...
```

### Flux simplifié

```mermaid
flowchart TD
  UI[Écrans Expo Router] --> Hooks[Hooks métier et composants]
  Hooks --> RTK[RTK Query + Redux Toolkit]
  RTK --> Zod[Validation des réponses Zod]
  RTK --> API[Himba API NestJS]
  RTK --> Secure[Expo SecureStore : access/refresh]
  API --> DB[(PostgreSQL / Prisma)]
  API --> Redis[(Redis : sessions)]
  API --> R2[Cloudflare R2 : médias]
  API --> PSP[Stripe / Hub2 côté API]
  Hooks --> Player[AudioPlayerProvider]
  Player --> Audio[expo-audio / cache fichier]
  Hooks --> Push[expo-notifications]
  Push --> ExpoPush[Expo Push / FCM]
```

## Bootstrap et providers

Le fichier `src/app/_layout.tsx` initialise dans l'ordre l'hydratation de session, l'enregistrement push, la synchronisation des notifications et les gestionnaires de notification. Il installe `Provider` Redux, `GestureHandlerRootView`, `HimbaStripeProvider`, `ToastProvider`, puis `AudioPlayerProvider`. `src/app/index.tsx` attend l'hydratation et redirige l'utilisateur vers les routes authentifiées ou la connexion.

`src/app/(app)/_layout.tsx` contrôle l'accès aux pages privées. **La protection réelle des données reste assurée par les guards et contrôles côté API** ; les redirections frontend ne sont pas un mécanisme de sécurité serveur.

## Store et API

`src/store/index.ts` déclare les reducers `auth`, `player`, `hiddenContent` et le reducer RTK Query, puis installe son middleware. `src/store/api/baseApi.ts` centralise l'URL API, le Bearer, le refresh sur erreur 401 et la configuration de cache/refetch. Les fichiers `*Api.ts` définissent les endpoints ; `src/schemas` valide les réponses à l'exécution. En cas de changement DTO backend, maintenir en cohérence **route → réponse backend → schéma Zod → endpoint RTK → écran**.

## Audio

`AudioPlayerProvider` maintient l'instance native de lecteur pour éviter de détruire la session média lors d'un changement de titre. Le `playerSlice` contient les métadonnées UI, la file, shuffle et repeat ; la progression est sortie du cycle React dans `playerProgressStore.ts`. Les URLs signées sont en cache mémoire et les médias peuvent être préchargés localement. Voir [AUDIO.md](AUDIO.md).

## Gestion des responsabilités

- **Écran / composant :** présentation et interaction.
- **Hook :** coordination d'un parcours (achat, lecture, push, onboarding).
- **RTK Query :** contrat HTTP, invalidation des caches.
- **Zod :** parsing et validation des données venant du réseau.
- **Provider :** ressources longue durée (lecteur, Stripe, toast).
- **Backend :** identité, autorisation, paiements confirmés, persistance, URL signées.

## Chantiers de vigilance

`AudioPlayerProvider.tsx` et `studio.tsx` sont des fichiers assez volumineux et essentiels ; privilégier des changements testés avec un appareil réel. Les différences iOS/Android/web sont importantes : une variante `.web.ts` existe pour le paiement. `src/store/index.ts` désactive `serializableCheck` : ne pas considérer cet état comme un blanc-seing pour stocker des secrets. Les tokens sont volontairement hors Redux.
