/**
 * Conditions artiste affichées dans l’app (ArtistTermsGate).
 * Texte aligné sur docs/conditions-artistes.md — bump la version à chaque changement.
 */
export const ARTIST_TERMS_VERSION = '1.0';

export const ARTIST_TERMS_TITLE = 'Conditions artistes Himba';

export const ARTIST_TERMS_BODY = `Conditions artistes — Himba (version ${ARTIST_TERMS_VERSION})

En créant un profil artiste ou en publiant sur Himba, tu acceptes les CGU, la Politique de confidentialité, les présentes Conditions artistes (licence + déclaration de droits) et les conditions Stripe.

1. Gratuité
La création du profil artiste est gratuite. Aucun abonnement ni cotisation obligatoire. Himba peut prélever une commission sur les ventes (taux communiqué / configurable, pouvant être 0 % au démarrage).

2. Identité & paiements (Stripe)
Pour monétiser, tu dois compléter la vérification d’identité (KYC) via Stripe Connect dans l’app. Stripe traite tes pièces d’identité et infos de paiement. Himba reçoit surtout le statut de ton compte (en attente, restreint, vérifié). Sans KYC valide, la monétisation peut rester bloquée. Le KYC ne prouve pas que tu détiens les droits sur chaque titre.

3. Publication
Formats audio acceptés : M4A, AAC, MP3. Pochettes : JPEG, PNG, WebP. Prix : gratuit ou payant dans les bornes affichées (ex. 0,50 € à 99,99 €), en euros. Tu es responsable des fichiers, métadonnées et visuels.

4. Licence accordée à Himba
Tu restes propriétaire de tes œuvres. Tu accordes à Himba une licence non exclusive, mondiale, limitée aux services Himba : hébergement, streaming, vente/téléchargement le cas échéant, affichage des pochettes et métadonnées, promotion sur la plateforme, et sous-traitance technique (stockage, CDN, paiements).

5. Déclaration de droits (garantie)
En publiant, tu déclarés disposer de tous les droits et autorisations nécessaires (auteurs, interprètes, producers, samples, featuring, pochette, etc.) et que l’œuvre ne porte pas atteinte aux droits de tiers. Toute fausse déclaration peut entraîner retrait, suspension des paiements et fermeture de compte.

6. Revenus
Les achats passent par Stripe. Himba calcule commission et part artiste. Les versements suivent Stripe Connect et les règles Himba (y compris suspension en cas de fraude, litige de droits ou KYC incomplet). Tu es responsable de tes obligations fiscales.

7. Modération
Himba peut retirer un contenu, restreindre ou bannir un compte en cas de manquement, signalement fondé ou obligation légale.

8. Documents complets
Le texte intégral (CGU, confidentialité, conditions artistes, liens Stripe) est disponible dans la documentation Himba / auprès du support. En cochant la case après lecture, tu confirmes accepter la version ${ARTIST_TERMS_VERSION}.
`;
