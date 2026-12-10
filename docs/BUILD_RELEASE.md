# Build et publication Android / iOS

## État de la configuration

`app.json` : application `Himba`, version `1.0.25`, schéma `himba`, Android `fr.cellulenoire.himba` avec `versionCode: 27`, iOS `fr.cellulenoire.himba`, identifiants `owner`/`projectId` EAS existants. `eas.json` : profils `development`, `preview`, `production` et publication Android sur la piste interne (`draft`). Le dépôt a été inspecté, **aucun build n'a été exécuté dans le cadre de cet audit**.

## Commandes existantes

```powershell
npm ci
npx expo start
npm run build:android:preview   # eas build --platform android --profile preview
npm run build:android           # eas build --platform android --profile production
npm run submit:android          # soumettre dernier build sur piste interne
```

La CLI EAS doit être disponible (`npx eas-cli ...` ou installation documentée dans l'équipe) et le compte Expo doit avoir les permissions adéquates. `npm run android` est une commande de **build natif local**, différente d'un build EAS.

## Processus conseillé

1. Valider code, version, migrations API, environnement backend correspondant.
2. Mettre à jour la version (`app.json`/`package.json` selon politique de version) et `android.versionCode` avant nouvelle publication si requis.
3. Vérifier les variables du profil EAS et **ne jamais exposer de secrets backend** dans un `EXPO_PUBLIC_*`.
4. Générer un `preview` puis tester sur des appareils de l'équipe : login, audio, background, FCM et paiement en sandbox.
5. Vérifier les éléments de conformité magasins et les consentements légaux.
6. Lancer le build de production, tester l'artefact, puis soumettre avec les autorisations du propriétaire des stores.
7. Consigner build ID, commit Git, version, versionCode, changelog, incidents, procédure de rollback.

## Points bloquants / décisions

- Le profil EAS `production` embarque **encore `pk_test_*`** pour Stripe ; tester uniquement des paiements de test tant que la configuration reste ainsi.
- Les règles Apple/Google concernant les achats de musique numérique au sein d'une app doivent être analysées et validées **avant mise en vente** ; ne pas présumer que Stripe en app native est autorisé pour ces achats.
- Les accès Expo/EAS, Firebase, Google Play Console, Apple Developer et signatures de l'application doivent être formellement transférés selon la politique du client.
- `credentials.json` suivi dans Git contient des informations de signature **sensibles** ; voir `SECURITY.md` pour traiter l'exposition avant passation.
- `google-services.json` contient la configuration publique Firebase ; ne pas le confondre avec un compte de service FCM, qui lui doit rester privé.
- Le projet possède des indications iOS dans `app.json` mais le fonctionnement d'une build iOS / APNs n'est **pas validé** dans cet audit.

## Note sur les signatures Android

Si l'application est déjà publiée, distinguer la **clé d'upload** de la **clé de signature d'application** gérée par Play App Signing. Changer arbitrairement de keystore sans connaître ce statut peut empêcher une mise à jour. Effectuer un inventaire des clés, retirer les secrets des dépôts, changer les mots de passe/identifiants exposés selon ce qui est techniquement possible et demander une réinitialisation de clé d'upload via Google Play si nécessaire. Les opérations sensibles doivent être menées par le propriétaire légitime des comptes.
