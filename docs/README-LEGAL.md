# Documentation juridique Himba

Documents rédigés le **8 août 2026** à partir de l’analyse du code **himba-front** + **himba-api** (MVP mobile gratuit, Stripe PaymentIntent + Connect KYC, pas d’abonnement).

| Document | Fichier | Rôle |
|----------|---------|------|
| CGU | [cgu.md](./cgu.md) | Contrat utilisateurs (auditeurs + cadre général) |
| Politique de confidentialité | [politique-confidentialite.md](./politique-confidentialite.md) | Données personnelles (pas de politique cookies web) |
| Conditions artistes | [conditions-artistes.md](./conditions-artistes.md) | Licence d’exploitation + déclaration de droits |
| Conditions Stripe | [conditions-stripe.md](./conditions-stripe.md) | Synthèse + **liens officiels** Stripe |

## À compléter avant publication

Dans tous les fichiers, remplacer les placeholders `[…]` :

- raison sociale, forme, siège, immatriculation ;
- e-mails support / legal / privacy / copyright ;
- droit applicable et juridiction ;
- durées de conservation précises (historique IP, etc.).

## Écarts produit connus (transparence)

Ces points sont **volontairement** reflétés ou signalés dans les textes :

1. **`acceptArtistTerms`** validé à l’API mais **non persisté** (version / horodatage) — à ajouter pour l’audit.
2. **Pas d’auto-suppression de compte** dans l’app — demande via support.
3. **Transferts Stripe automatiques** vers Connect : montants `artistAmount` calculés ; le process de payout opérationnel doit rester aligné au code au fil des releases.
4. **Téléchargement / achat album** : prévus côté API ; l’UI peut être partielle — les CGU parlent de « lorsque disponible ».
5. **Gate d’âge** : déclaré dans les CGU, **pas encore** contrôlé dans l’UI.
6. Texte in-app artiste : `src/constants/artistTerms.ts` — à synchroniser avec `conditions-artistes.md`.

## Avertissement

Ces documents sont une **base produit / juridique de travail**. Ils ne remplacent pas la relecture d’un **avocat** (Bénin ± UE selon votre audience).
