# Paiements, artistes et KYC

## État constaté

- L'API prend en charge les intentions de paiement Stripe et des webhooks ; les droits d'achat sont enregistrés **côté serveur**.
- Le mobile intègre `@stripe/stripe-react-native` et `PaymentSheet` pour les titres payants, via `src/hooks/usePurchaseTrack.ts`.
- L'API expose également le parcours d'achat d'albums ; les niveaux d'intégration UI des différents achats doivent être vérifiés en recette.
- L'API expose les paiements Hub2 (Mobile Money), **mais leur intégration mobile n'a pas été développée, conformément à la décision du porteur du projet**.
- Le parcours KYC artiste Stripe est présent dans le mobile (`src/hooks/useArtistStripeOnboarding.ts`). L'API gère en outre un KYC manuel, dont le parcours mobile complet reste à vérifier/construire.

## Paiement Stripe natif

1. `POST /payments/tracks/:trackId/intent` via `paymentsApi.ts`.
2. Réponse `clientSecret` / `paymentIntentId` validée par Zod.
3. `HimbaStripeProvider` fournit Stripe ; `usePurchaseTrack` appelle `initPaymentSheet` puis `presentPaymentSheet`.
4. Stripe avertit le serveur via le **webhook signé** `/webhooks/stripe`.
5. L'API inscrit l'achat puis autorise le stream ; le mobile teste de nouveau `/tracks/:id/stream` pour vérifier que l'accès est débloqué.

Les clés `sk_*` et `whsec_*` ne doivent **jamais** être incluses dans l'application. La clé `pk_test_*` ou `pk_live_*` est publique, mais elle doit correspondre au même environnement que les clés backend.

### Important avant une mise en vente

Le profil EAS `production` contient actuellement une clé **publique Stripe de test (`pk_test`)**. Ce n'est pas un secret, mais cela n'autorise pas de vraies transactions. Ne pas passer en live sans validation des parcours, webhooks, remboursement, droit d'auteur et règles des magasins d'applications relatives aux biens numériques (Google Play Billing et achats intégrés Apple, selon cas et juridictions).

La variante `src/hooks/usePurchaseTrack.web.ts` désactive volontairement le paiement Stripe sur web.

## Onboarding artiste

Le mobile ouvre un lien Stripe Connect Express via `POST /artists/me/stripe/onboarding-link`, puis tente de rafraîchir le statut KYC (`/artists/me`) et le rôle utilisateur (`/users/me`). Retour via `himba://artist/kyc` et écran `src/app/(app)/artist/kyc.tsx`. L'API doit traiter les événements Connect et déterminer quand le rôle `ARTIST` est réellement autorisé.

La documentation API décrit également l'upload de documents d'identité pour le KYC manuel dans un bucket R2 privé. **Limiter strictement l'accès à ces pièces** ; ne pas les placer dans des liens publics ou les journaux.

## Hub2 : élément de roadmap, pas incident

Les routes API Hub2 concernent les intentions, tentatives de paiement, authentification éventuelle et confirmation par webhook. Elles ne sont **pas câblées à RTK Query et à une interface dans ce mobile**. Le prochain développeur ne doit pas tenter un simple « correctif API » ; c'est une fonctionnalité frontend à concevoir, tester avec l'API en sandbox puis faire valider (montants EUR ↔ XOF, opérateur, OTP, événements asynchrones, état d'erreur, idempotence et commission).

## Recette ciblée

Stripe test : paiement réussi, refusé, annulé, webhook retardé, webhook dupliqué, réseau coupé entre PaymentSheet et API. KYC : dossier pending, retour deep link, vérifié, refusé, accès Studio. Vérifier séparément paiements album et cas iOS.
