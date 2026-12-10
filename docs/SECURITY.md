# Sécurité et confidentialité — actions prioritaires

## ALERTE : credentials Android suivis dans Git

Au moment de l'audit, le dépôt **public** contient `credentials.json` avec des champs de mots de passe liés au keystore Android. Son contenu **ne doit pas être reproduit dans la documentation**. Bien que `.gitignore` exclue déjà `/credentials.json`, le fichier apparaît dans l'arbre Git : un fichier précédemment ajouté reste suivi tant qu'il n'est pas explicitement retiré de l'index.

**Procédure de traitement (à coordonner avec le propriétaire des stores et les autres contributeurs) :**

1. Considérer les valeurs comme **compromises** et inventorier les identifiants/signatures associés (ne pas les coller dans un ticket).
2. Vérifier la configuration Google Play App Signing, EAS et l'usage de la clé (clé d'upload vs clé de signature d'application).
3. Retirer le fichier du suivi Git **sans le supprimer de la machine** : `git rm --cached credentials.json` puis commit. Vérifier qu'il reste ignoré.
4. Le retrait du dernier commit **ne purge pas l'historique**. Organiser une réécriture de l'historique via outil spécialisé (`git filter-repo` / BFG), en collaboration avec l'équipe : sauvegarde, invalidation des anciennes copies/forks et reclonage requis. Ne pas réécrire une branche partagée sans accord.
5. Changer/révoquer les identifiants exposés **lorsque techniquement possible** ; pour une clé d'upload Play, la rotation peut nécessiter un reset officiel. Une clé de signature d'application peut être soumise à une procédure de mise à niveau spécifique. Ne pas remplacer les clés à l'aveugle.
6. Vérifier GitHub, archives, CI et anciennes releases pour d'autres copies.

Le fichier `google-services.json` contient des paramètres de configuration Firebase généralement destinés au client ; il **ne remplace pas** une clé privée de compte de service FCM. La présence d'un fichier de configuration Firebase n'est pas, à elle seule, une fuite de secret de service.

## Sécurité des variables

- `EXPO_PUBLIC_API_URL` et `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY` sont visibles dans l'application : ne jamais leur donner des secrets.
- La clé secrète Stripe, les secrets webhook, JWT, Hub2, Mailjet et Cloudflare R2 restent exclusivement côté backend.
- Ne pas loguer les JWT, les données de paiement, les documents KYC ni les réponses d'API contenant des informations personnelles.
- Le refresh token est persistant en SecureStore ; le backend doit appliquer expiration, révocation, limite de sessions et protection contre la réutilisation.
- Les routes privées sont sécurisées **au niveau du backend** ; un redirect dans Expo Router est une commodité UI.

## Média et données personnelles

Le backend émet des liens de médias signés. La fonctionnalité `src/lib/audio/cacheTrackAudio.ts` précharge des fichiers audio dans le cache local. **Vérifier** l'isolation du cache par compte et les règles de conservation pour les titres payants, surtout après logout ou changement de compte. Éviter toute sauvegarde ou exposition publique de pièces d'identité KYC ; valider chiffrement, accès et rétention côté backend.

## Autres vérifications de passation

- Authentification du compte Expo/EAS et droits minimaux des collaborateurs.
- Contrôle des accès Firebase, Google Play, Apple et Stripe ; révocation des anciens intervenants quand nécessaire.
- Tests de sécurité des liens `himba://...` et des URL de retour Stripe (deep link).
- Politique de protection des données : voir `docs/README-LEGAL.md`, et demander une revue juridique des textes et écrans ; plusieurs éléments y sont encore déclarés « à compléter ».
- Vérifier que les rapports `coverage/` générés ne contiennent pas de données sensibles ou informations inutiles à conserver dans Git.
