# Conditions artistes — Licence d’exploitation & Déclaration de droits — Himba

**Version :** 1.0  
**Dernière mise à jour :** 8 août 2026  
**Documents liés :** [CGU](./cgu.md) · [Politique de confidentialité](./politique-confidentialite.md) · [Conditions Stripe](./conditions-stripe.md)

> En créant un profil artiste, en cochant l’acceptation des conditions artiste dans l’application, ou en publiant une œuvre, vous acceptez le présent document. À faire valider par un avocat. Compléter les mentions `[…]`.

---

## Partie A — Conditions artistes

### A.1 Objet

Les présentes Conditions artistes complètent les CGU Himba pour toute personne qui :

- s’inscrit avec un compte artiste ;
- crée un profil artiste (« devenir artiste ») ;
- publie, modifie ou monétise des œuvres sur Himba.

Elles constituent, avec la déclaration de la Partie C, un **engagement contractuel** entre vous et l’éditeur Himba (**[raison sociale]**).

### A.2 Gratuité du profil

La création et l’entretien d’un **profil artiste sont gratuits**.  
Il n’y a **pas d’abonnement** ni de cotisation obligatoire pour publier au MVP.

Himba se rémunère éventuellement par une **commission** sur les ventes (taux configurable, pouvant être **0 %** au démarrage). Le taux applicable est celui en vigueur au moment de la vente et/ou communiqué dans l’app / ces conditions.

### A.3 Parcours KYC et rôle artiste

1. Vous créez un profil artiste (à l’inscription ou via le parcours dédié).
2. Pour encaisser / activer pleinement la monétisation, vous devez compléter l’**onboarding Stripe Connect** (vérification d’identité — KYC) proposé dans l’application (navigateur sécurisé Stripe).
3. Tant que le statut KYC n’est pas **vérifié**, certaines capacités (notamment liées aux paiements) peuvent être limitées. Le rôle `ARTIST` côté plateforme est aligné sur la validation KYC selon les règles techniques Himba.
4. Si le compte Connect est révoqué ou devient non conforme, Himba peut retirer les capacités artiste / monétisation.

**Important :** le KYC Stripe prouve l’**identité / éligibilité paiement** du bénéficiaire. Il ne prouve **pas** que vous détenez les droits sur chaque morceau publié. La Partie C (déclaration de droits) reste obligatoire.

### A.4 Publication des œuvres

Vous pouvez publier des titres (et albums le cas échéant) avec :

| Élément | Règles MVP |
|---------|------------|
| Audio | **M4A, AAC ou MP3** (autres formats refusés) |
| Pochette | JPEG, PNG ou WebP |
| Prix | Gratuit, ou payant entre les bornes affichées (ex. **0,50 € – 99,99 €**) |
| Métadonnées | Titre, genre, etc. — exactes et à jour |
| Devise | Prix et paiements en **euros (EUR)** |

Vous êtes seul responsable du contenu, des métadonnées, des visuels et des informations fournies.

### A.5 Interdictions spécifiques artiste

Il est notamment interdit de publier :

- des œuvres dont vous n’avez pas les droits ou autorisations ;
- des contenus contrefaisants, frauduleux, illicites ou contraires aux CGU ;
- des fichiers malveillants ou trompeurs (fausse identité d’artiste, métadonnées mensongères).

Himba peut retirer toute œuvre, suspendre la monétisation ou le compte, et coopérer avec les ayants droit / autorités.

### A.6 Revenus et commission

- Lorsqu’un auditeur achète une œuvre payante, Stripe encaisse le paiement au profit du flux plateforme.
- Himba enregistre l’achat, calcule la **commission plateforme** et le **montant artiste**.
- Les versements vers votre compte Connect s’effectuent selon les règles Stripe et les processus Himba (y compris délais, seuils, et suspensions en cas de litige, chargeback, fraude ou contestation de droits).
- Vous êtes responsable de vos **obligations fiscales** dans votre pays.

Himba peut suspendre un reversement le temps d’une vérification (fraude, litige de droits, KYC incomplet, obligation légale).

### A.7 Modération et sanctions

Himba peut avertir, retirer un contenu, restreindre ou bannir un compte conformément aux CGU et aux procédures de signalement (motifs : contenu inapproprié, fraude, usurpation, spam, copyright, autre).

### A.8 Résiliation

Vous pouvez cesser d’utiliser les services artistes et demander la fermeture du compte via le support.  
Himba peut résilier l’accès artiste en cas de manquement grave ou répété, de KYC invalide, ou d’obligation légale.

Les licences déjà consenties pour des exploitations légitimes passées (ex. auditeurs ayant acheté) peuvent survivre dans la mesure nécessaire.

### A.9 Acceptation et versions

L’acceptation peut être recueillie dans l’app (case à cocher après lecture, y compris lors d’un changement de nom d’artiste).  
La version applicable est indiquée en tête du présent document et/ou dans l’application (`ARTIST_TERMS_VERSION`).  
**Recommandation produit :** journaliser côté serveur la version acceptée et l’horodatage (aujourd’hui l’API valide le booléen sans le persister — à prévoir pour une preuve d’audit).

---

## Partie B — Licence d’exploitation accordée à Himba

### B.1 Pas de cession de propriété

Sous réserve des présentes, **vous restez propriétaire** (ou titulaire des droits que vous déclarez) de vos œuvres. Aucune cession globale de vos droits d’auteur / voisins n’est effectuée au profit de Himba du seul fait de la publication.

### B.2 Licence

Pour chaque œuvre que vous publiez ou maintenez sur Himba, vous accordez à Himba une **licence mondiale, non exclusive, gratuite** (hors partage des revenus issus des ventes selon la Partie A), **cessible aux sous-traitants techniques**, pour :

1. **héberger**, stocker, encoder / transcoder techniquement si nécessaire ;
2. **reproduire** techniquement (CDN, cache, sauvegardes) ;
3. **communiquer au public** et **mettre à disposition** en streaming les utilisateurs autorisés ;
4. permettre le **téléchargement** aux acheteurs lorsque la fonctionnalité est offerte ;
5. **afficher** titres, pochettes, noms d’artiste, métadonnées et extraits raisonnables pour la promotion sur Himba ;
6. **commercialiser** l’œuvre aux prix que vous avez fixés (ou gratuit) ;
7. générer des **statistiques** d’écoute / vente liées à l’œuvre.

Cette licence est accordée **uniquement** pour l’exploitation des services Himba décrits dans les CGU.

### B.3 Durée

La licence dure tant que l’œuvre est disponible sur Himba et pour la durée nécessaire aux exploitations légitimes déjà consenties (ex. fichier déjà acheté par un auditeur, obligations légales de conservation).

Vous pouvez demander le retrait d’une œuvre selon les outils / support Himba ; un délai technique peut s’appliquer. Le retrait ne rend pas illégaux les achats antérieurs déjà effectués.

### B.4 Sous-licences techniques

Himba peut faire appel à des prestataires (hébergement R2, CDN, Stripe, etc.) pour exécuter la licence, sans élargir l’exploitation commerciale hors Himba sans votre accord.

### B.5 Suggestions produit

Les idées d’amélioration de l’app (hors vos œuvres musicales) peuvent être utilisées par Himba sans rémunération, sauf disposition légale contraire.

---

## Partie C — Déclaration de titularité des droits

**En publiant une œuvre sur Himba, vous déclarez et garantissez que :**

1. Vous êtes **titulaire** des droits nécessaires **ou** disposez de **toutes les autorisations** (auteurs, compositeurs, artistes-interprètes, producteurs, samples, beats, featuring, labels, éditeurs, etc.) pour :
   - publier l’œuvre sur Himba ;
   - l’exploiter en streaming ;
   - la vendre / la télécharger numériquement le cas échéant ;
   - utiliser le titre, les crédits et la pochette associés.
2. L’œuvre et ses éléments **ne portent pas atteinte** aux droits de tiers (PI, image, personnalité, marques, etc.).
3. Les **métadonnées** (titre, artistes, crédits) sont **exactes**.
4. Si l’œuvre est **assistée ou générée par IA**, vous disposez des droits / licences sur les outils et sorties utilisés, et vous vous engagez à le déclarer lorsque Himba le demande.
5. Vous indemniserez Himba contre toute réclamation de tiers résultant d’une fausse déclaration ou d’une atteinte aux droits, dans les limites autorisées par la loi.

Toute fausse déclaration peut entraîner retrait immédiat, suspension des paiements, fermeture de compte et poursuites.

### Signalement copyright

Les ayants droit peuvent écrire à **[copyright@…]** ou utiliser le signalement in-app (motif copyright).

---

## Partie D — Loi applicable

Les présentes Conditions artistes sont régies par le même droit que les CGU Himba (**[droit béninois / À COMPLÉTER]**), sous réserve des dispositions impératives applicables.

---

*Himba — Conditions artistes / Licence / Déclaration de droits v1.0*
