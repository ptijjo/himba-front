# Politique de confidentialité — Himba

**Version :** 1.1  
**Dernière mise à jour :** 8 août 2026  

> Document aligné sur l’application mobile Himba et l’API associées. À faire valider par un avocat / DPO. Compléter les mentions `[…]` (responsable de traitement, contacts).

---

## 1. Qui est responsable du traitement ?

Le responsable du traitement des données personnelles collectées via Himba est :

| Mention | Valeur |
|--------|--------|
| Organisme | **[Raison sociale — éditeur Himba]** |
| Adresse | **[Adresse complète]** |
| Contact vie privée | **[privacy@… ou legal@…]** |
| Support | **[support@…]** |

Application concernée : **Himba** (`fr.cellulenoire.himba` sur Android et iOS).  
Services backend : `https://himba.cellulenoire.fr`.

---

## 2. Champ d’application

La présente politique décrit comment nous collectons, utilisons, conservons et partageons vos données lorsque vous utilisez :

- l’application mobile Himba ;
- les e-mails transactionnels liés au compte ;
- les parcours de paiement et de vérification d’identité via Stripe.

**Himba est une application mobile.** Le fonctionnement principal ne repose pas sur des cookies de navigateur web. Les SDK et permissions du téléphone (notifications, stockage sécurisé, photos, etc.) jouent ce rôle côté app.  
Pour la publicité éventuelle (rémunérée) et la distinction **cookies vs tracking mobile**, voir la **section 10**.

---

## 3. Données que nous collectons

### 3.1 Données de compte

| Donnée | Exemples | Source |
|--------|----------|--------|
| Identifiants | e-mail, nom d’utilisateur, hash du mot de passe | Inscription / profil |
| Profil | bio, URL d’avatar | Profil |
| Rôle / statut | LISTENER, ARTIST, ADMIN ; ACTIVE, RESTRICTED, BANNED | Compte / modération |
| Vérification e-mail | date de vérification | Flux auth |

Nous **ne stockons pas** votre mot de passe en clair (hash côté serveur).

### 3.2 Données artiste & paiement artiste

| Donnée | Exemples |
|--------|----------|
| Profil artiste | displayName, bio, cover |
| Stripe Connect | `stripeAccountId`, statut KYC (`PENDING` / `RESTRICTED` / `VERIFIED`), indicateurs charges/payouts, exigences Stripe |
| Catalogue | titres, albums, genres, prix (€), métadonnées, fichiers audio / pochettes |

Les documents d’identité du KYC sont recueillis et traités **par Stripe** dans le parcours d’onboarding hébergé ; Himba reçoit principalement des **statuts** et identifiants de compte, pas vos pièces d’identité complètes.

### 3.3 Achats auditeur

| Donnée | Exemples |
|--------|----------|
| Achats | titre / album acheté, montant (€), commission plateforme, part artiste, identifiant PaymentIntent Stripe |
| Moyen de paiement | traité par Stripe (Himba ne conserve pas le PAN complet de la carte) |

### 3.4 Usage de la plateforme

| Donnée | Exemples |
|--------|----------|
| Écoutes | événements d’écoute (titre, horodatage, progression éventuelle) |
| Bibliothèque | favoris, follows, playlists, notes (1–5) |
| Signalements | type de cible, motif, détails optionnels, statut de traitement |
| Notifications in-app | titre, corps, métadonnées de navigation, lu / non lu |

### 3.5 Données techniques & sécurité

| Donnée | Exemples | Finalité |
|--------|----------|----------|
| Jetons d’auth | access / refresh tokens | Stockés sur l’appareil (Secure Store) ; session côté serveur (Redis) |
| Tentatives de connexion | login normalisé, succès/échec, **adresse IP**, **User-Agent** | Sécurité, anti-abus |
| Jetons push | Expo Push Token, plateforme (Android / iOS) | Notifications |
| Fichiers locaux | cache audio temporaire sur l’appareil | Lecture hors latence réseau |
| Logs techniques | erreurs serveur, métriques d’infra | Exploitation & sécurité |

### 3.6 Données que nous ne collectons pas (état actuel)

- Pas de SDK d’analytics marketing type Amplitude / Mixpanel / Firebase Analytics dans l’app actuelle.
- Pas de réseau publicitaire tiers (AdMob, etc.) branché dans l’app à la date de cette version — une publicité rémunérée pourra être introduite ultérieurement (voir section 10).
- Pas de date de naissance collectée dans l’UI actuelle (l’âge relève de votre déclaration aux CGU).

---

## 4. Finalités et bases légales

Selon votre juridiction, les bases peuvent être : **exécution du contrat**, **intérêt légitime**, **obligation légale**, et le cas échéant **consentement** (ex. notifications push).

| Finalité | Exemples | Base typique |
|----------|----------|--------------|
| Fournir le service | compte, catalogue, stream, playlists | Contrat |
| Paiements & monétisation | Stripe PaymentIntent, Connect, historique d’achats | Contrat / obligation légale |
| KYC artiste | onboarding Stripe, statut de vérification | Obligation légale / contrat |
| Sécurité | limitation de sessions, historique de login, détection fraude | Intérêt légitime / obligation légale |
| Modération | signalements, sanctions | Intérêt légitime / obligation légale |
| E-mails transactionnels | vérification e-mail, reset mot de passe | Contrat |
| Notifications push | sorties, follows, suites de signalements | Consentement (permission OS) |
| Amélioration produit | statistiques agrégées d’usage côté serveur | Intérêt légitime |
| Publicité (si activée) | affichage d’annonces, mesure d’audience pub, éventuel ciblage | Consentement et/ou intérêt légitime selon le type de pub et la loi applicable |
| Répondre aux autorités | réquisitions légales | Obligation légale |

---

## 5. Destinataires et sous-traitants

Nous ne vendons pas vos données. Nous les partageons uniquement lorsque nécessaire :

| Destinataire | Rôle |
|--------------|------|
| **Stripe** | Paiements, fraude, Connect / KYC — [politique Stripe](https://stripe.com/privacy) |
| **Cloudflare R2** | Hébergement des fichiers (audio en accès signé temporaire, visuels) |
| **Mailjet** | Envoi d’e-mails transactionnels |
| **Expo / Google FCM** (Android) | Acheminement des notifications push |
| **Apple / Google** | Distribution de l’app, éventuelles données de crash store |
| **Équipe Himba / admin** | Support, modération |
| Autorités | Sur réquisition légale |

Les URL de streaming / téléchargement audio sont **signées** et à durée limitée (ordre de grandeur : quelques minutes) afin de limiter l’accès non autorisé.

---

## 6. Transferts hors de votre pays

Selon l’hébergement et les prestataires (Stripe, Cloudflare, Mailjet, etc.), des données peuvent être traitées dans l’UE, aux États-Unis ou ailleurs. Nous nous appuyons sur les mécanismes proposés par ces prestataires (clauses contractuelles types, etc.) dans la mesure applicable. À compléter selon votre configuration d’hébergement réelle **[région serveur / base de données]**.

---

## 7. Durées de conservation

| Catégorie | Orientation |
|-----------|-------------|
| Compte actif | Pendant la vie du compte |
| Inscription non vérifiée | Purge possible après expiration du lien (ex. **48 h**) |
| Tokens reset mot de passe | Court TTL (ex. **1 h**) |
| Sessions / refresh | Selon TTL JWT / Redis |
| Historique de connexion (IP, UA) | Durée nécessaire à la sécurité, puis suppression ou anonymisation **[À fixer — ex. 12 mois]** |
| Achats & facturation | Durées légales / comptables applicables |
| Écoutes, favoris, playlists | Tant que le compte existe, sauf suppression |
| Signalements | Le temps du traitement + conservation justifiée (litiges, obligations) |
| Jetons push | Tant que l’appareil est enregistré ; suppression à la déconnexion / révocation |
| Cache audio local | Géré sur l’appareil ; effaçable avec les données de l’app |

---

## 8. Sécurité

Mesures notamment mises en œuvre :

- mots de passe hashés ;
- jetons d’accès / refresh hors du state applicatif Redux, dans le Secure Store de l’appareil ;
- HTTPS pour les appels API ;
- audio source en stockage privé + URL signées à TTL court ;
- limitation de tentatives de connexion et de sessions ;
- moindre exposition des données (profils publics **sans** e-mail).

Aucun système n’est infaillible. Signalez toute suspicion à **[support@…]**.

---

## 9. Vos droits

Selon la loi applicable (notamment lois africaines de protection des données et, si vous êtes concerné, RGPD), vous pouvez disposer de droits d’**accès**, **rectification**, **effacement**, **limitation**, **opposition**, **portabilité**, et du droit d’introduire une réclamation auprès d’une autorité de contrôle.

### Comment les exercer

Contactez **[privacy@… / support@…]** en précisant votre demande et l’e-mail du compte. Nous pourrons vérifier votre identité avant de répondre.

### Suppression de compte

À la date de rédaction, l’application **ne propose pas encore** de bouton d’auto-suppression de compte. Vous pouvez demander la suppression via le support. Certaines données (achats, logs de sécurité, signalements) peuvent être conservées si la loi ou la défense de droits l’exige. Un administrateur peut également supprimer un compte dans le cadre de la modération.

### Notifications push

Vous pouvez refuser ou retirer la permission dans les réglages du téléphone. La déconnexion révoque en principe le jeton push côté serveur.

### Publicité / traçage

Lorsque de la publicité est active, vous pouvez selon les cas : refuser le consentement proposé dans l’app, limiter le suivi publicitaire dans les réglages iOS / Android, ou nous contacter pour exercer votre droit d’opposition (dans les limites de la loi).

---

## 10. Publicité rémunérée, cookies et tracking mobile

### 10.1 Principe

Himba peut, moyennant rémunération, **autoriser ou diffuser de la publicité** dans l’application ou sur des espaces liés au service (bandeaux, contenus sponsorisés, partenariats, réseaux publicitaires, etc.).

**Autoriser de la publicité rémunérée n’équivaut pas, en soi, à déposer un « cookie ».**  
Un cookie au sens classique est un mécanisme de **navigateur web**. Sur une **application mobile native**, la publicité repose en général sur d’autres technologies (SDK, identifiants publicitaires de l’appareil, etc.).

### 10.2 Cookies vs publicité dans l’app

| Situation | Cookie navigateur ? | Ce qui se passe en pratique |
|-----------|---------------------|-----------------------------|
| Pub via **SDK** dans l’app native (ex. réseau pub mobile) | **Non** | SDK, identifiant publicitaire (ex. GAID Android / IDFA iOS), éventuel tracking |
| Pub « maison » / partenariat affiché sans réseau de tracking | **Non** | Affichage d’un contenu sponsorisé ; données limitées selon le dispositif |
| **Site web** ou **WebView** Himba avec pubs web | **Oui, possible** | Cookies / stockage web + éventuelle politique cookies dédiée |
| Parcours Stripe hébergé dans un navigateur in-app | Possible côté Stripe | Voir la politique cookies / confidentialité de Stripe |

En résumé : **pub rémunérée ≠ cookie automatique**. En revanche, dès qu’il y a mesure d’audience, personnalisation ou partage avec un réseau pub, il s’agit souvent d’un **traitement de données / traçage**, qui doit être décrit et, selon la loi et les stores, soumis à **transparence et consentement** (ex. cadre ATT sur iOS, réglages de pub Android, règles RGPD / ePrivacy si applicables).

### 10.3 État actuel et évolution

- **À la date de la version 1.1** : aucun réseau publicitaire tiers n’est branché dans l’app inventoriée.
- **Si Himba active de la publicité**, nous mettrons à jour la présente section (et le cas échéant les CGU) pour préciser :
  - le ou les prestataires (ex. Google AdMob, Meta, régie partenaire) ;
  - les données concernées (identifiant pub, infos approximatives d’appareil, événements d’impression / clic, etc.) ;
  - si la pub est contextuelle (non ciblée sur votre profil) ou personnalisée ;
  - comment refuser ou limiter le suivi.
- Si un **site web** Himba avec cookies publicitaires est mis en ligne, une **information cookies** (bandeau / politique cookies) pourra être ajoutée **en complément** de la présente politique — sans confondre cookies web et pubs SDK mobile.

### 10.4 Finalités possibles de la publicité

Lorsqu’elle est active, la publicité peut servir à :

- financer le service (rémunération Himba et/ou partenaires) ;
- afficher des annonces pertinentes ou des contenus sponsorisés ;
- mesurer les performances des campagnes (impressions, clics), dans les limites du consentement et de la configuration technique.

Himba ne vend pas votre catalogue d’écoute à des annonceurs hors du cadre décrit ici et dans les mises à jour de cette politique.

---

## 11. Mineurs

Le service s’adresse aux personnes d’au moins **13 ans** (auditeurs). Nous ne collectons pas sciemment de données d’enfants en deçà. Si vous pensez qu’un mineur non éligible a créé un compte, contactez-nous pour suppression.

---

## 12. Modifications

Nous pouvons mettre à jour cette politique. La version et la date figurent en tête. Les changements importants seront signalés par un moyen raisonnable (application, e-mail).

---

## 13. Contact

- Vie privée : **[privacy@…]**
- Support : **[support@…]**
- Éditeur : **[raison sociale + adresse]**

---

*Himba — Politique de confidentialité v1.1*
