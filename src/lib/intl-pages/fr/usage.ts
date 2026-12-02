import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const usage: LegalPageContent = {
  title: 'Politique d’utilisation',
  description:
    'Ce que cette page indique sur le paiement sur le site web Nutree. Elle n’indique pas que le site envoie un e-mail d’activation ou un lien profond.',
  toc: 'Table des matières',
  backHome: 'Retour à l’accueil',
  home: 'Accueil',
  copyright: 'Nutree. Tous droits réservés.',
  links: { privacy: 'Politique de confidentialité', terms: 'Conditions d’utilisation' },
  effectiveDate: '27/08/2026',
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Champ d’application',
      body: [
        `La présente Politique d’utilisation concerne le site web Nutree (${LEGAL_COMPANY.websiteDisplay}). Prestataire : ${LEGAL_COMPANY.legalNameEn}. Adresse e-mail publiée de la société : ${LEGAL_COMPANY.email}.`,
        'La page d’achat en vietnamien peut afficher un virement VietQR annuel unique. La page d’achat en anglais n’affiche pas ce paiement VietQR. L’achat intégré Apple, l’achat intégré Google Play et le paiement web Paddle sont décrits dans la [Politique de paiement](/fr/payment). La présente page n’indique pas que ces trois canaux utilisent un lien profond du site web.',
        'La présente page n’indique pas que le site web envoie un e-mail d’activation ou un lien profond.',
      ],
    },
    {
      title: 'Étape 1 — Choisir une offre sur le site web',
      body: [
        'Sur la page d’achat en vietnamien, VietQR est proposé pour une seule offre : un virement annuel unique. La présente page n’indique pas que ce paiement propose une offre mensuelle.',
        'Le montant affiché sur l’écran que vous utilisez est le montant correspondant à cet écran. La présente page ne publie pas de second prix.',
      ],
      images: [
        {
          src: '/images/vi/dashboard.webp',
          alt: 'Aperçu de l’application Nutree',
          caption: 'Illustration de l’application Nutree.',
        },
      ],
    },
    {
      title: 'Étape 2 — Effectuer le paiement',
      body: [
        'Suivez les instructions de paiement affichées à l’écran (par exemple, un virement bancaire avec VietQR et le montant exact indiqué).',
        'Virez le montant exact et conservez votre reçu de paiement ou la référence de la transaction.',
        `Si le paiement vous demande d’envoyer un reçu, envoyez-le via [Facebook Messenger](https://m.me/1019820571221637) ou à ${LEGAL_COMPANY.email}, avec le libellé du virement ou la référence de la commande.`,
      ],
      images: [
        {
          src: '/pay/mbbank-vietqr.png',
          alt: 'Exemple de paiement par virement bancaire VietQR pour Nutree',
          caption: 'Exemple : scannez le code VietQR ou copiez les coordonnées bancaires, puis virez le montant exact.',
        },
      ],
    },
    {
      title: 'Étape 3 — E-mail et liens',
      body: [
        'La présente page n’indique pas qu’un paiement effectué sur le site web est suivi d’un e-mail d’activation ou d’un lien profond.',
        'Si vous recevez un message concernant un achat, vérifiez qui l’a envoyé avant d’ouvrir un lien. Nutree ne demande jamais de mot de passe bancaire par e-mail ou par messagerie.',
        `Si vous avez besoin d’aide, contactez [Facebook Messenger](https://m.me/1019820571221637) ou ${LEGAL_COMPANY.email} en joignant votre preuve de paiement et l’adresse e-mail que vous avez utilisée.`,
      ],
    },
    {
      title: 'Étape 4 — Utiliser l’application',
      body: [
        'La présente page ne donne pas d’étapes d’activation propres à chaque appareil.',
        'L’achat intégré Apple, l’achat intégré Google Play et le paiement web Paddle sont régis par la [Politique de paiement](/fr/payment). Ils n’utilisent pas l’écran VietQR en vietnamien.',
        'Installez Nutree depuis la boutique d’applications de votre appareil si vous ne l’avez pas déjà.',
      ],
      images: [
        {
          src: '/images/vi/meal-scanning.webp',
          alt: 'Scan de repas dans Nutree',
          caption: 'Illustration du scan de repas dans l’application Nutree.',
        },
      ],
    },
    {
      title: 'Correspondance du compte et sécurité',
      body: [
        'Lorsqu’un écran vous demande de vous connecter, utilisez l’adresse e-mail que cet écran demande.',
        'Si vous recevez un lien concernant un achat, ne le partagez pas. La présente page n’indique pas la durée de validité d’un lien.',
        'Nutree ne demande jamais votre mot de passe bancaire par e-mail ou par messagerie.',
      ],
    },
    {
      title: 'Dépannage',
      body: [
        `Aucun e-mail du site web : la présente page n’indique pas que le site web en envoie un. Si vous avez besoin d’aide, contactez [Facebook Messenger](https://m.me/1019820571221637) ou ${LEGAL_COMPANY.email} en joignant une preuve de paiement.`,
        `Si l’accès payant est absent, contactez le même lien Messenger ou ${LEGAL_COMPANY.email} en joignant votre reçu.`,
      ],
    },
    {
      title: 'Politiques associées',
      body: [
        'Voir aussi : [Politique de paiement](/fr/payment) · [Politique tarifaire](/fr/pricing) · [Annulation et remboursements](/fr/cancellation) · [Réclamations et assistance](/fr/complaints) · [Conditions d’utilisation](/fr/terms).',
      ],
    },
  ],
};
