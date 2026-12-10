# Lecture audio et cache

## Fichiers à connaître

| Fichier | Responsabilité |
|---|---|
| `src/providers/AudioPlayerProvider.tsx` | Instance native `expo-audio`, audio arrière-plan, lock-screen, progression |
| `src/store/slices/playerSlice.ts` | Titre courant, file, repeat/shuffle, erreurs et achat requis |
| `src/lib/audio/playTrackCore.ts` | Déclenche stream, gère réponse et journalisation lecture |
| `src/lib/audio/streamUrlCache.ts` | Cache mémoire des URL signées, marge expiration 30 s |
| `src/lib/audio/cacheTrackAudio.ts` | Préchargement local des fichiers audio dans le cache de l'app |
| `src/lib/audio/playerProgressStore.ts` | Progression hors cycle principal de rendu |
| `src/lib/audio/handleLockScreenRemoteSkip.ts` | Boutons suivant/précédent via média système |
| `src/components/player/*` | MiniPlayer, contrôles, file et interface |
| `patches/expo-audio+1.1.1.patch` | Personnalisation des contrôles lock-screen Expo Audio |

## Parcours de lecture

1. L'écran appelle `usePlayTrack` puis `playTrackCore(track, queue?)`.
2. L'app consulte `getCachedStreamUrl(track.id)` ; sinon RTK Query appelle `/tracks/:id/stream`.
3. Si l'accès est refusé avec `403`, l'UI marque le titre comme nécessitant un achat (`PurchaseGate`).
4. Sinon, le store enregistre `streamUrl` et la file, l'AudioPlayerProvider lance la lecture, puis le client peut signaler `/plays`.
5. `AudioPlayerProvider` privilégie une URI en cache local si disponible ; les pistes voisines peuvent être préchargées en arrière-plan.

Le cache local est un **cache technique**, pas une licence de téléchargement hors-ligne définitive. Une revue sécurité/produit doit vérifier la protection des morceaux payants et l'expiration des droits : un fichier audio préchargé pourrait persister localement même lorsque l'URL signée a expiré.

## Audio arrière-plan et verrouillage

L'app utilise `shouldPlayInBackground: true`, un service de lecteur maintenu vivant et des commandes média à l'écran verrouillé. `app.json` déclare le mode iOS `UIBackgroundModes: ["audio"]` et des permissions Android de service foreground. Le patch Expo Audio évite de détruire la MediaSession à chaque changement de titre.

**Toute évolution de `expo-audio`, de la version SDK Expo ou du patch doit être validée sur Android réel et iOS**. Un test web/Expo Go ne suffit pas pour l'audio en arrière-plan.

## Recette audio

- Gratuit : play, pause, reprise, seek, titre suivant/précédent.
- Payant non acheté : retour `403` → interface d'achat ; pas de lecture contournant la vérification backend.
- Acheté : confirmation webhook → lecture débloquée.
- Fin de morceau : auto-avance et modes répétition/shuffle.
- App en arrière-plan, écran verrouillé, casque/Bluetooth, interruption (appel entrant).
- Mauvais réseau et expiration URL signée (stream renouvelé).
- Plusieurs changements rapides de titres : aucune lecture du mauvais fichier ni double événement.
- Déconnexion / changement de compte : s'assurer que les médias en cache d'un autre utilisateur ne deviennent pas accessibles sans autorisation.
