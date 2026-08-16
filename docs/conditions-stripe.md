# Conditions Stripe — Himba

**Version :** 1.0  
**Dernière mise à jour :** 8 août 2026  
**Documents liés :** [CGU](./cgu.md) · [Politique de confidentialité](./politique-confidentialite.md) · [Conditions artistes](./conditions-artistes.md)

---

## 1. Pourquoi Stripe ?

Himba utilise **Stripe** comme prestataire de paiement pour :

| Usage | Qui est concerné | Mécanisme Himba |
|-------|------------------|-----------------|
| Achat de titres / albums | Auditeurs | **PaymentIntent** (devise **EUR**, paiement carte dans l’app) |
| Vérification d’identité & compte de versement | Artistes | **Stripe Connect** (onboarding Express / recipient, pays configuré **FR** dans l’API actuelle) |

Himba **ne stocke pas** les numéros complets de cartes bancaires. Les données de paiement sensibles sont traitées par Stripe.

---

## 2. Documents Stripe à accepter (liens officiels)

En utilisant les paiements ou le parcours KYC Himba, vous êtes également soumis aux conditions de Stripe. Consultez et acceptez notamment :

### Services de paiement (acheteurs & plateforme)

- **Conditions des services Stripe**  
  https://stripe.com/legal/ssa  
  (ou version locale : https://stripe.com/fr/legal/ssa )

- **Politique de confidentialité Stripe**  
  https://stripe.com/privacy  
  (FR : https://stripe.com/fr/privacy )

- **Politique de cookies Stripe** (parcours web KYC / Checkout hébergés)  
  https://stripe.com/legal/cookies  
  (FR : https://stripe.com/fr/legal/cookies )

### Connect / artistes (versements & KYC)

- **Stripe Connect — accords & documentation légale**  
  https://stripe.com/legal/connect-account  
  (FR : https://stripe.com/fr/legal/connect-account )

- **Centre d’aide Connect / vérification d’identité**  
  https://support.stripe.com/topics/connect  
  https://support.stripe.com/questions/know-your-customer-obligations-for-stripe-connect-platforms  

Les URL exactes peuvent évoluer ; en cas de divergence, **le site Stripe fait foi**.

Lors de l’onboarding Connect dans le navigateur in-app, Stripe affiche ses propres écrans d’acceptation : vous devez les lire et les accepter pour finaliser le KYC.

---

## 3. Ce que fait Himba vs ce que fait Stripe

| Sujet | Himba | Stripe |
|-------|-------|--------|
| Prix du titre | Affiché / fixé par l’artiste dans l’app | Encaisse le paiement |
| Commission plateforme | Calculée et enregistrée à l’achat | N/A (sauf frais Stripe) |
| Carte bancaire | Non stockée en clair chez Himba | Traitement PCI |
| KYC artiste | Déclenche le lien d’onboarding, stocke le statut | Collecte pièce d’identité / infos bancaires |
| Litige / chargeback | Peut suspendre contenus ou reversements | Gère le litige paiement selon ses règles |
| Remboursement contenu numérique | Selon CGU + loi applicable | Exécute le flux de remboursement si déclenché |

Les **frais Stripe** (interchange, commissions Stripe) peuvent s’appliquer en plus de la commission Himba ; ils relèvent du barème Stripe.

---

## 4. Parcours acheteur (auditeur)

1. Vous choisissez d’acheter un titre (ou un album lorsque proposé).
2. L’app demande un **PaymentIntent** à l’API Himba.
3. Vous payez via la feuille de paiement Stripe dans l’app (carte ; Apple Pay / Google Pay peuvent être absents selon configuration).
4. Après confirmation (webhook Stripe → Himba), l’achat est enregistré et le stream / téléchargement est débloqué.

En cas d’échec de paiement, aucun droit d’accès payant n’est ouvert.

Deep link de retour utilisé par l’app : `himba://stripe-redirect`.

---

## 5. Parcours artiste (Connect / KYC)

1. Depuis Himba, vous ouvrez le lien d’onboarding Stripe (`himba://artist/kyc` au retour).
2. Vous fournissez à **Stripe** les informations d’identité et de paiement demandées.
3. Stripe notifie Himba de l’état du compte (`PENDING`, `RESTRICTED`, `VERIFIED`, exigences restantes, etc.).
4. Une fois vérifié, les capacités artiste / monétisation sont alignées sur les règles Himba.

Refuser le KYC ou fournir des informations inexactes peut empêcher la monétisation ou entraîner la suspension des capacités artiste.

---

## 6. Devises, pays, limitations

- Devise des PaymentIntents Himba : **EUR** uniquement (MVP).
- Compte Connect créé avec une configuration pays **FR** dans l’API actuelle — si vous êtes dans un autre pays, le parcours peut être inadapté ; contactez le support avant de publier / monétiser.
- Himba et Stripe peuvent refuser une transaction (fraude, sanctions, non-conformité).

---

## 7. Données personnelles

Le traitement des données de paiement et KYC par Stripe est décrit dans la politique de confidentialité Stripe.  
Le traitement par Himba (identifiants de paiement, statuts KYC, historique d’achats) est décrit dans la [Politique de confidentialité Himba](./politique-confidentialite.md).

---

## 8. Support

- Problème d’achat ou de déblocage après paiement : **[support@…]** (Himba)
- Problème d’identité / compte bancaire Connect : commencez par le parcours Stripe, puis Himba support si besoin
- Litige juridique Himba : **[legal@…]**

---

*Himba — Conditions Stripe (synthèse + liens officiels) v1.0*
