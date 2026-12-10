# Notifications in-app et push

## Fonctionnement actuel

- `src/hooks/usePushRegistration.ts` s'active lorsque l'authentification est hydratée. Il demande les permissions, obtient un token Expo et l'envoie à `POST /devices/push-token`.
- `src/lib/push/registerForPush.ts` configure le canal Android `sorties_v2`, obtient le token et gère une alerte locale.
- `src/hooks/useNotificationsLiveSync.ts` interroge `/notifications` toutes les **8 secondes** quand l'utilisateur est connecté, met à jour le badge et réagit aux push distants.
- `src/hooks/useNotificationOpenHandler.ts` gère les clics sur notifications et navigue vers un profil artiste ou utilisateur ; les notifications liées aux signalements restent dans Actus.
- `src/app/(app)/(tabs)/explore.tsx` présente la boîte « Actus », permet de marquer lu, supprimer et vider.
- `authApi.ts` tente de désenregistrer le token push lors du logout.

## Infrastructure

Le backend `himba-api` stocke les tokens appareil, gère des notifications utilisateur et envoie vers Expo Push. Android dépend de FCM v1 configuré dans Expo/EAS, et iOS dépendra d'APNs. Le fichier `google-services.json` est référencé dans `app.json` ; ce n'est pas la clé privée du compte de service Firebase. **Ne jamais committer une clé de service FCM privée.**

## Tests à exécuter

- Appareil Android physique avec une build native EAS configurée pour FCM v1.
- Permission accordée/refusée, rotation token, changement de compte, logout.
- Push lorsque l'app est ouverte, en arrière-plan, ou complètement fermée.
- Actualisation Actus via polling même sans push système.
- Ouverture de l'application depuis une notification ; pas de double navigation/alerte.
- Notifications « nouvel abonné », « sortie titre/album », signalements, sanctions.

## Document déjà présent à conserver

`docs/PUSH_FCM.md` contient la procédure existante pour FCM v1 et les identifiants Expo. Le présent fichier est **complémentaire**, il ne la remplace pas. Avant release, recouper l'identifiant de canal `sorties_v2` du code avec la documentation existante qui peut mentionner une ancienne valeur (`sorties`).

Expo Go n'est **pas un critère de validation** de la réception des push distants Android/FCM : utiliser une development build ou preview correctement signée.
