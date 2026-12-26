import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const cancellation: LegalPageContent = {
  title: 'Politique d’annulation et de remboursement',
  description:
    'Comment résilier un abonnement Nutree, quel accès subsiste après la résiliation et comment les remboursements sont traités sur chaque boutique.',
  toc: 'Table des matières',
  backHome: 'Retour à l’accueil',
  home: 'Accueil',
  copyright: 'Nutree. Tous droits réservés.',
  links: { privacy: 'Politique de confidentialité', terms: 'Conditions d’utilisation' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.2',
  sections: [
    {
      title: 'Vue d’ensemble',
      body: [
        `Nutree est vendue par quatre canaux : achat intégré Apple, achat intégré Google Play, paiement web Paddle et virement bancaire VietQR unique. Prestataire : ${LEGAL_COMPANY.legalNameEn}. Adresse : ${LEGAL_COMPANY.addressEn}. Aide pour la résiliation : Facebook Messenger ou ${LEGAL_COMPANY.email}.`,
        'Les achats effectués via Apple, Google Play et Paddle peuvent se renouveler jusqu’à leur résiliation sur ce canal. VietQR est un paiement unique et ne se renouvelle pas automatiquement.',
        'Nutree prend en charge un remboursement dans les 14 jours suivant l’achat. Cela couvre les achats VietQR et web, Google Play et l’App Store. Pour les achats App Store, Apple décide du remboursement selon sa propre procédure. Paddle est le commerçant de référence pour le paiement web. Voir les [Conditions acheteur de Paddle](https://www.paddle.com/legal/buyer-terms). Cela ne renonce pas à un droit du consommateur auquel le droit applicable n’autorise pas à renoncer.',
      ],
    },
    {
      title: 'Comment résilier',
      body: [
        'Paiement web Nutree (Paddle) : utilisez le lien « Gérer l’abonnement » figurant dans l’e-mail de votre transaction Paddle ou rendez-vous sur [paddle.net](https://paddle.net).',
        'Achat intégré Apple : ouvrez Réglages sur votre iPhone ou iPad, touchez votre nom, puis touchez Abonnements. Sélectionnez Nutree, touchez Annuler l’abonnement, puis confirmez.',
        'Achat intégré Google Play : Google Play → Profil → Paiements et abonnements → Abonnements → Nutree → Annuler.',
        'VietQR : il n’y a aucun renouvellement à résilier. Le virement est unique. Un remboursement dans les 14 jours suivant un achat VietQR est pris en charge ; contactez Nutree avec le reçu du virement.',
        'La suppression de l’application Nutree ou de votre compte Nutree n’annule pas un abonnement Apple, Google Play ou Paddle.',
      ],
    },
    {
      title: 'Ce qui se passe après la résiliation',
      body: [
        'Après une résiliation réussie, le renouvellement automatique s’arrête. Vous conservez les fonctionnalités payantes jusqu’à la fin de la période de facturation en cours qui a déjà été payée.',
        'À la fin de la période, l’accès payant prend fin, sauf si vous vous réabonnez. Des fonctionnalités gratuites ou limitées (le cas échéant) peuvent rester disponibles selon la conception du produit.',
        'Vous pouvez vous réabonner ultérieurement via un canal d’achat Nutree disponible.',
      ],
    },
    {
      title: 'Paiement web Paddle',
      body: [
        'Les achats effectués via le paiement web de Nutree sont traités par Paddle. Paddle est le commerçant de référence pour ces achats.',
        'Un remboursement dans les 14 jours suivant un achat par paiement web est pris en charge. Demandez-le via Paddle ou contactez Nutree. Voir les [Conditions acheteur de Paddle](https://www.paddle.com/legal/buyer-terms).',
        'Cela ne constitue pas une renonciation à un droit du consommateur auquel la loi applicable ne permet pas de renoncer.',
        `Pour obtenir de l’aide afin de retrouver une transaction Paddle, utilisez Facebook Messenger ou écrivez à ${LEGAL_COMPANY.email} en indiquant l’adresse e-mail de votre compte Nutree, l’identifiant de la transaction, la date et le montant.`,
      ],
    },
    {
      title: 'Remboursements des achats intégrés Google Play',
      body: [
        'Dans les 48 heures suivant un prélèvement Google Play, vous pouvez demander un remboursement dans Google Play avec le compte qui a payé. Google examine ces demandes et statue. Voir [Demander un remboursement sur Google Play](https://support.google.com/googleplay/answer/15574897).',
        'Un remboursement dans les 14 jours suivant un achat Google Play est pris en charge. Après 48 heures, contactez Nutree. Nous examinons chaque demande et pouvons rembourser via Google Play.',
        'La résiliation d’un abonnement Google Play met fin aux renouvellements futurs. Elle ne rembourse pas un prélèvement déjà effectué.',
        `Pour contacter Nutree, utilisez Facebook Messenger ou écrivez à ${LEGAL_COMPANY.email} en indiquant l’adresse e-mail de votre compte Nutree et le numéro de commande figurant sur votre reçu Google Play.`,
      ],
    },
    {
      title: 'Remboursements des achats intégrés iOS (Apple App Store)',
      body: [
        'Un remboursement dans les 14 jours suivant un achat App Store est pris en charge. Pour les achats traités par l’Apple App Store, Apple décide du remboursement selon sa propre procédure.',
        'Rendez-vous sur [reportaproblem.apple.com](https://reportaproblem.apple.com), connectez-vous avec l’identifiant Apple utilisé pour l’achat, sélectionnez la transaction Nutree et envoyez la demande de remboursement.',
        `Pour obtenir de l’aide concernant l’activation ou un accès manquant après un paiement via l’App Store, utilisez Facebook Messenger ou écrivez à ${LEGAL_COMPANY.email} en indiquant l’adresse e-mail de votre compte Nutree et le reçu Apple ou l’identifiant de la transaction.`,
      ],
    },
    {
      title: 'Suppression du compte et résiliation',
      body: [
        'Résiliez un abonnement Apple, Google Play ou Paddle sur le canal concerné, en suivant les étapes ci-dessus. VietQR ne se renouvelle pas ; il n’y a donc aucun renouvellement à résilier.',
        'Supprimer le compte Nutree = la commande de compte dans l’application décrite sur la page publique de suppression. La présente politique ne promet pas de date à laquelle les données seront effacées.',
        'Ce sont deux actions distinctes. La suppression du compte n’annule pas un abonnement Apple, Google Play ou Paddle.',
      ],
    },
    {
      title: 'Contact et réclamations',
      body: [
        `Aide pour la résiliation : [Facebook Messenger](https://m.me/1019820571221637) ou ${LEGAL_COMPANY.email}.`,
        'Pour les réclamations formelles ou les escalades, consultez notre [Politique de réclamations](/fr/complaints).',
      ],
    },
  ],
};
