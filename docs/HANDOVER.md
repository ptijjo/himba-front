# Passation du projet Himba Mobile — checklist opérationnelle

**Responsable sortant :** à compléter  
**Responsable entrant :** à compléter  
**Date de transfert :** à compléter  
**API correspondante :** https://github.com/ptijjo/himba-api  
**Mobile :** https://github.com/ptijjo/himba-front

## État fonctionnel confirmé par lecture du code

- Application React Native / Expo SDK 54 avec navigation Expo Router.
- Parcours compte utilisateur, bibliothèque, artistes, albums, titres et Studio.
- Tokens Bearer stockés en SecureStore ; refresh silencieux côté RTK Query.
- Lecture audio `expo-audio`, URLs R2 signées et cache/prefetch local.
- Achat Stripe natif pour les titres et prise en compte du webhook côté serveur.
- Notifications Actus, push Expo/FCM et signalements.

**À confirmer par recette :** bon fonctionnement de chaque parcours en conditions réelles ; état exact du paiement album, du KYC manuel côté mobile, de la distribution iOS, de la publication aux stores.

**Décision produit explicite :** Hub2 est **implémenté côté API uniquement**. L'absence de parcours Hub2 dans le mobile est **volontaire** et constitue une fonctionnalité future, pas une anomalie.

## Priorités de reprise

### P0 — Sécurité et gestion des accès

- [ ] Traiter `credentials.json` suivi dans le dépôt public (voir `SECURITY.md`) et renouveler/révoquer ce qui peut l'être.
- [ ] Confirmer à qui appartiennent Expo/EAS, Firebase, Google Play, Apple et Stripe.
- [ ] Transmettre les accès individuellement, avec permissions minimales et canal sécurisé.
- [ ] Contrôler absence d'autres secrets dans Git / GitHub / logs.

### P1 — Reproductibilité

- [ ] Cloner `himba-api` et `himba-front` dans **deux nouveaux dossiers**.
- [ ] Configurer le `.env` de chaque projet sans diffuser les secrets.
- [ ] Démarrer l'API, valider `GET /health`, PostgreSQL, Redis, R2 en mode test.
- [ ] Exécuter `npm ci`, appliquer le patch `expo-audio`, démarrer le mobile.
- [ ] Obtenir une build Android preview, tester sur appareil réel.
- [ ] Exécuter lint, TypeScript, tests Jest et conserver les résultats.

### P1 — Parcours métier

- [ ] Inscription / vérification e-mail / login / refresh / logout.
- [ ] Publication artiste (avec KYC), lecture gratuite et payante.
- [ ] Paiement Stripe sandbox + webhook → accès débloqué.
- [ ] Push FCM et affichage Actus, demande de permission, logout.
- [ ] Bibliothèque / playlist / likes / suivi / signalement.
- [ ] Audio arrière-plan / lock-screen / cache, appareils Android variés.

### P2 — Préparation production et roadmap

- [ ] Vérifier politique des stores pour achats de musique numérique et conformité Stripe.
- [ ] Remplacer `pk_test` du profil EAS `production` **uniquement lorsque la mise en paiement live est validée**.
- [ ] Valider et compléter les documents juridiques `docs/README-LEGAL.md`.
- [ ] Décider du KYC manuel côté mobile (API disponible, UI à confirmer).
- [ ] Planifier Hub2 mobile séparément (besoin confirmé, non réalisé à ce stade).
- [ ] Vérifier états de builds iOS/APNs si iOS est dans le périmètre contractuel.
- [ ] Supprimer du suivi Git les artefacts `coverage/` après accord.

## Dépendances d'infrastructure à transmettre

| Service / compte | Ce que le repreneur doit récupérer | Mode de transmission |
|---|---|---|
| GitHub | Accès aux deux dépôts, droits de contribution | Invitation personnelle |
| Expo/EAS | Organisation/projet, builds, credentials signés | Invitation propriétaire + gestionnaire de secrets |
| Firebase | Projet FCM v1, accès console et service accounts | Invitation limitée ; pas de JSON privé dans Git |
| Stripe | Comptes test et live, webhooks, Connect | Invitation et secrets côté serveur uniquement |
| Cloudflare R2 | Médias publics/privés et bucket KYC | Accès séparé côté backend |
| Backend PostgreSQL/Redis | Bases et comptes **de test** | Procédure API sans divulgation de production |
| Stores mobiles | Google Play / Apple Developer selon cible | Accès nominatif, pas de partage de mot de passe |

## Informations non déductibles des dépôts

À faire renseigner par le propriétaire/équipe : fonctionnalités réellement acceptées ; calendrier de livraison ; comptes commerciaux ; état des publications store ; environnement de préproduction ; incidents connus ; stratégie de backup et reprise API ; destinataires du support ; documents et licences de contenus musicaux ; tests de conformité juridique ; contacts techniques et métier.

## Critère d'acceptation de la passation

Le repreneur doit être capable, sur une machine neuve, de cloner les deux repos, démarrer une API de test, se connecter via une app Android de développement, écouter un titre accessible, effectuer un achat Stripe **test** avec webhook et utiliser les notifications Actus, puis expliquer les points restant à implémenter sans accès aux secrets de production non nécessaires.
