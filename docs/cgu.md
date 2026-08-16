# Conditions Générales d’Utilisation — Himba

**Version :** 1.0  
**Dernière mise à jour :** 8 août 2026  

> Document rédigé pour coller au produit mobile Himba (MVP). À faire valider par un avocat avant publication store / mise en production. Les mentions entre crochets `[…]` doivent être complétées (entité juridique).

---

## 1. Objet et acceptation

Les présentes Conditions Générales d’Utilisation (« **CGU** ») régissent l’accès et l’utilisation de l’application mobile **Himba** (Android / iOS), des services associés et, le cas échéant, du site ou des pages web liées à la marque Himba.

Himba est une plateforme de **streaming et de vente de musique à l’unité** : les artistes publient leurs titres (gratuits ou payants) ; les auditeurs écoutent, achètent, organisent leur bibliothèque et signalent les contenus problématiques.

En créant un compte, en vous connectant ou en utilisant Himba, vous reconnaissez avoir lu et accepté les présentes CGU ainsi que, selon votre usage :

- la [Politique de confidentialité](./politique-confidentialite.md) ;
- les [Conditions artistes / licence & déclaration de droits](./conditions-artistes.md) (si vous créez un profil artiste ou publiez) ;
- les [Conditions Stripe](./conditions-stripe.md) et les conditions Stripe applicables (paiements et KYC).

Si vous n’acceptez pas ces documents, n’utilisez pas Himba.

---

## 2. Éditeur du service

Le service Himba est édité et exploité par :

| Mention | Valeur |
|--------|--------|
| Raison sociale | **[À COMPLÉTER — ex. HIMBA …]** |
| Forme juridique | **[À COMPLÉTER]** |
| Siège social | **[Adresse complète — Abomey-Calavi, Bénin, ou autre]** |
| Immatriculation | **[N° RCCM / équivalent]** |
| Contact support | **[support@…]** |
| Contact juridique | **[legal@…]** |
| Signalements droits d’auteur | **[copyright@…]** |
| Application | Himba — package `fr.cellulenoire.himba` |
| API / services | `https://himba.cellulenoire.fr` |

Dans les présentes, « **Himba** » désigne l’éditeur ci-dessus.

---

## 3. Description des services (MVP)

Himba propose notamment, selon votre rôle et la disponibilité technique :

### 3.1 Auditeurs (`LISTENER`)

- Création de compte, connexion, gestion du profil (pseudo, avatar, bio le cas échéant).
- Catalogue de titres / albums, recommandations simples.
- Écoute en streaming (titres gratuits, ou payants après achat).
- Achat de titres (et, lorsque disponible, d’albums) via **Stripe** (carte bancaire, devise **EUR** ou **FCFA**).
- Téléchargement des œuvres acquises lorsque la fonctionnalité est disponible.
- Favoris, suivi d’artistes, playlists, notes (1 à 5), historique d’écoute.
- Notifications push (si autorisées) et fil d’actus in-app.
- Signalement de contenus ou de comptes.

### 3.2 Artistes

- Création d’un **profil artiste** (inscription en tant qu’artiste ou parcours « devenir artiste ») — **gratuit**, **sans abonnement**.
- Vérification d’identité et compte de paiement via **Stripe Connect** (KYC) — voir Conditions artistes et Conditions Stripe.
- Publication de titres (audio **M4A / AAC / MP3**, pochette JPEG / PNG / WebP), gratuits ou payants dans les bornes tarifaires affichées (actuellement **0,50 € à 99,99 €**).
- Gestion du catalogue (modification / suppression des œuvres dont vous êtes propriétaire, sous réserve des règles Himba).
- Perception des montants issus des ventes selon les modalités prévues (commission plateforme, Stripe).

Le rôle technique `ARTIST` est attribué lorsque le parcours KYC Stripe est validé, conformément au fonctionnement de la plateforme. Un administrateur peut disposer de capacités étendues (modération, publication).

### 3.3 Ce que Himba n’est pas (MVP)

- Pas d’abonnement auditeur ou artiste obligatoire.
- Pas de cookies web « publicitaires » : l’usage principal est l’**application mobile**.
- Pas de réseau social type fil de posts / commentaires publics (hors fonctionnalités listées).
- Google Pay / Apple Pay peuvent être indisponibles selon la configuration du moment (paiement carte via Stripe).

Himba peut faire évoluer, suspendre ou retirer des fonctionnalités pour des raisons techniques, légales, de sécurité ou commerciales. En cas d’impact significatif, nous nous efforçons d’en informer les utilisateurs par un moyen approprié (application, e-mail).

---

## 4. Accès, âge et éligibilité

### 4.1 Compte obligatoire

L’accès au catalogue, au player, à la bibliothèque et aux achats nécessite un **compte authentifié**. Il n’existe pas de mode invité pour ces services.

### 4.2 Âge

- **Auditeurs** : vous devez avoir au moins **13 ans**. Si la loi de votre pays exige l’autorisation d’un parent ou tuteur, vous déclarez l’avoir obtenue.
- **Artistes / publication / monétisation** : vous devez avoir la **capacité juridique** de conclure un contrat dans votre pays (en pratique, la majorité légale, sauf représentation dûment autorisée).

Himba peut demander des vérifications (y compris via Stripe) et restreindre l’accès en cas de doute.

### 4.3 Exactitude des informations

Vous vous engagez à fournir des informations exactes, complètes et à jour (e-mail, pseudo, etc.) et à les maintenir à jour.

---

## 5. Compte, sécurité et sessions

### 5.1 Inscription et vérification e-mail

L’inscription requiert un nom d’utilisateur, une adresse e-mail et un mot de passe conforme aux règles de robustesse affichées. Un e-mail de **vérification** est envoyé ; le compte doit être vérifié dans le délai indiqué (actuellement **48 heures**), faute de quoi l’inscription peut être purgée.

**Aucun jeton d’accès n’est délivré à l’inscription** : après vérification, vous vous connectez manuellement.

### 5.2 Connexion et jetons

Après connexion, Himba stocke localement sur l’appareil des jetons d’accès et de rafraîchissement dans un stockage sécurisé du système (**Secure Store**). Ces jetons ne sont pas destinés à être partagés. Vous êtes responsable de la confidentialité de vos identifiants et de l’usage de votre compte, sauf notification rapide d’une compromission.

### 5.3 Sessions

Himba peut limiter le nombre de sessions simultanées (actuellement jusqu’à **3** appareils côté serveur). La déconnexion révoque la session courante. Un changement de mot de passe peut révoquer d’autres sessions.

### 5.4 Statuts de compte

Votre compte peut être :

- **ACTIVE** — usage normal ;
- **RESTRICTED** — usage possible avec restrictions décidées par la modération ;
- **BANNED** — accès refusé (connexion et usage bloqués).

---

## 6. Règles d’utilisation

Vous vous engagez à utiliser Himba conformément à la loi et aux présentes CGU.

**Il est notamment interdit de :**

- publier ou diffuser des contenus illicites, frauduleux, haineux, harcelants, discriminatoires, ou portant atteinte aux droits de tiers (y compris propriété intellectuelle) ;
- usurper une identité, créer des comptes multiples pour frauder ou contourner les règles ;
- contourner les protections techniques (stream payant sans achat, extraction abusive d’URL signées, etc.) ;
- perturber le service (attaques, scraping non autorisé, automatisation abusive) ;
- revendre, redistribuer ou exploiter commercialement les fichiers téléchargés ou streamés hors des droits accordés ;
- utiliser Himba pour blanchiment, escroquerie ou toute activité illégale.

Himba peut retirer des contenus, limiter des fonctionnalités, suspendre ou fermer un compte, et conserver les éléments nécessaires à la défense de ses droits ou au respect d’obligations légales.

---

## 7. Contenu utilisateur et propriété intellectuelle

### 7.1 Vos contenus

Sauf contrat contraire, **vous conservez** les droits de propriété intellectuelle sur les œuvres et contenus que vous publiez. La publication sur Himba **n’entraîne pas** de cession de propriété au profit de Himba.

Pour les artistes, les conditions d’exploitation (licence), garanties et déclaration de titularité sont précisées dans les [Conditions artistes](./conditions-artistes.md).

### 7.2 Licence limitée pour les auditeurs

Le streaming confère un droit d’accès **personnel, limité, non exclusif, non transférable et révocable**.  
L’achat d’un titre confère un droit d’**usage personnel** du fichier / de l’accès téléchargement selon les fonctionnalités disponibles — **sans** transfert des droits d’auteur ou voisins.

### 7.3 Droits sur la plateforme

Himba (marque, logos, logiciels, interfaces, bases de données, éléments graphiques) reste protégé. Licence d’usage personnelle, limitée, non exclusive, non transférable et révocable pour utiliser l’application conformément aux CGU.

### 7.4 Signalements

Vous pouvez signaler un contenu ou un compte (motifs notamment : contenu inapproprié, fraude, usurpation, spam, atteinte au droit d’auteur, autre). Himba examine les signalements et peut demander des informations complémentaires. Les titulaires de droits peuvent contacter **[copyright@…]**.

---

## 8. Streaming, achats et téléchargements

### 8.1 Gratuit vs payant

- Titre **gratuit** (`prix` non défini) : streaming autorisé pour l’utilisateur connecté.
- Titre **payant** : streaming (et téléchargement le cas échéant) **uniquement** après achat valide enregistré ; à défaut, l’accès est refusé et un parcours d’achat est proposé.

### 8.2 Paiement

Les paiements acheteurs sont traités par **Stripe** (Payment Intent, devise **EUR**, moyens proposés dans l’application — typiquement carte). Himba ne stocke pas le numéro complet de votre carte. Voir [Conditions Stripe](./conditions-stripe.md).

Les achats de contenus numériques peuvent, selon la loi applicable, ne pas être remboursables une fois la fourniture commencée avec votre accord. Lorsque la loi vous accorde un droit impératif, Himba l’applique.

### 8.3 Qualité et disponibilité

Les URL de lecture / téléchargement sont **signées et temporaires**. La disponibilité dépend des fichiers fournis, du réseau, de la maintenance et des droits. Himba ne garantit pas une disponibilité ininterrompue.

---

## 9. Modèle économique

- **Inscription et profil artiste : gratuits** — pas de cotisation ni d’abonnement obligatoire au MVP.
- **Monétisation** : vente de titres (et albums le cas échéant) fixée par l’artiste dans les bornes Himba.
- **Commission plateforme** : Himba peut retenir un pourcentage sur les ventes (`PLATFORM_COMMISSION_PERCENT`, communiqué / configurable — démarrage possible à **0 %**). Le taux applicable est celui en vigueur au moment de la transaction et/ou indiqué aux artistes.
- Les montants dus aux artistes sont calculés et tracés ; le versement s’effectue via **Stripe Connect** sous réserve de compte vérifié et des règles Stripe / Himba (délais, suspensions en cas de fraude ou litige de droits).

---

## 10. Services tiers

Himba s’appuie notamment sur :

| Prestataire / techno | Usage |
|----------------------|--------|
| **Stripe** | Paiements acheteurs, Connect / KYC artistes |
| **Cloudflare R2** | Stockage fichiers (audio privé, visuels) |
| **Mailjet** | E-mails transactionnels (vérification, reset mot de passe) |
| **Expo / FCM** | Notifications push |
| Stores Google Play / Apple | Distribution de l’application |

L’utilisation de ces services peut être soumise à leurs propres conditions. Dans les limites de la loi, Himba n’est pas responsable des défaillances exclusivement imputables à un tiers.

---

## 11. Suspension et résiliation

### 11.1 Par vous

Vous pouvez demander la fermeture de votre compte via le support **[support@…]**. Certaines données peuvent être conservées pour obligations légales, fiscales, litiges ou sécurité (voir Politique de confidentialité).

### 11.2 Par Himba

Suspension temporaire ou fermeture notamment en cas de : non-respect des CGU, fraude, atteinte aux droits de tiers, KYC invalide ou révoqué, obligation légale, ou compte **BANNED**.

Un recours / demande de réexamen peut être adressé au support.

---

## 12. Limitation de responsabilité

Himba s’efforce d’offrir un service fiable. Aucun service en ligne n’est exempt d’incidents.

Dans les limites autorisées par la loi applicable :

- Himba n’est pas responsable des contenus publiés par les utilisateurs (Himba agit comme plateforme d’hébergement / diffusion selon les services proposés) ;
- Himba n’est pas responsable des dommages indirects résultant de l’usage ou de l’impossibilité d’utiliser le service ;
- vous êtes responsable de votre usage, de vos publications et du respect des lois qui vous sont applicables.

Aucune clause n’exclut une responsabilité qui ne peut légalement l’être (notamment en cas de faute lourde ou dol, ou droits consommateurs impératifs).

---

## 13. Données personnelles

Le traitement des données est décrit dans la [Politique de confidentialité](./politique-confidentialite.md).

---

## 14. Modification des CGU

Himba peut modifier les présentes CGU. La date de version est indiquée en tête. En cas de changement important, information par un moyen approprié. La poursuite d’utilisation après entrée en vigueur vaut acceptation, sous réserve des droits impératifs. Sinon, cessez d’utiliser le service et demandez la fermeture du compte.

---

## 15. Droit applicable et litiges

Les présentes CGU sont régies par le **droit [béninois / À COMPLÉTER]**, sous réserve des dispositions impératives du pays de résidence de l’utilisateur (notamment consommateurs).

En cas de litige, contactez d’abord le support pour une solution amiable. À défaut, les juridictions compétentes seront saisies conformément à la loi applicable. Médiation ou autre mode alternatif possible lorsque la loi le permet.

---

## 16. Contact

- Support : **[support@…]**
- Juridique : **[legal@…]**
- Droits d’auteur : **[copyright@…]**
- Services : `https://himba.cellulenoire.fr`

---

*Himba — Conditions Générales d’Utilisation v1.0*
