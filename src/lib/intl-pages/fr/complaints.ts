import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const complaints: LegalPageContent = {
  title: 'Réclamations et assistance',
  description:
    'Comment Nutree reçoit et traite les retours, les demandes d’assistance et les réclamations concernant les comptes, les paiements et les données.',
  toc: 'Table des matières',
  backHome: 'Retour à l’accueil',
  home: 'Accueil',
  copyright: 'Nutree. Tous droits réservés.',
  links: { privacy: 'Politique de confidentialité', terms: 'Conditions d’utilisation' },
  tableHeaders: ['Étape', 'Phase', 'Délai indiqué sur cette page'],
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Champ d’application et principes',
      body: [
        `S’applique à l’assistance et aux réclamations concernant les comptes, les fonctionnalités, les prix, les paiements, les renouvellements, la résiliation, les données et la qualité de service de Nutree. Prestataire : ${LEGAL_COMPANY.legalNameEn}. Adresse : ${LEGAL_COMPANY.addressEn}.`,
        'La réception est gratuite. Nous agissons de bonne foi, protégeons les informations de l’expéditeur et ne demandons jamais de mots de passe, de codes à usage unique (OTP), de CVV ni de numéros de carte de paiement complets.',
      ],
    },
    {
      title: 'Canaux de réception',
      body: [
        `Adresse e-mail publiée de la société : ${LEGAL_COMPANY.email}.`,
        `L’aide pour les paiements et l’accès utilise les mêmes contacts que la Politique de paiement : [Facebook Messenger](https://m.me/1019820571221637) ou ${LEGAL_COMPANY.email}.`,
        'Assistance ou retours dans l’application, lorsqu’ils sont disponibles.',
        `Courrier postal : ${LEGAL_COMPANY.legalNameEn}, ${LEGAL_COMPANY.addressEn}.`,
        `Site web : ${LEGAL_COMPANY.websiteDisplay}.`,
        'La présente page ne hiérarchise pas ces contacts et ne publie pas de délai de réponse.',
      ],
    },
    {
      title: 'Informations à fournir',
      body: [
        'Nom ou compte et adresse e-mail enregistrée.',
        'Ce qui s’est passé, quand, et quelle fonctionnalité ou quelle offre est concernée.',
        'Le reçu du canal qui vous a facturé (Apple, Google Play, Paddle ou le virement VietQR) si la réclamation concerne un paiement. Vous pouvez masquer les détails non nécessaires.',
        'Captures d’écran, version de l’application, appareil et démarches déjà tentées.',
        'Résultat souhaité. N’envoyez jamais de mots de passe, de codes à usage unique ni de numéros de carte complets.',
      ],
    },
    {
      title: 'Procédure',
      body: [
        'La présente page ne publie pas d’engagement de 3, 7 ou 15 jours ouvrables. Aucun délai de remplacement n’est indiqué ici.',
      ],
      table: [
        ['1', 'Réception et classement', 'Aucun délai n’est publié sur cette page'],
        ['2', 'Vérification', 'Aucun délai n’est publié sur cette page'],
        ['3', 'Proposition de résolution', 'Aucun délai n’est publié sur cette page'],
        ['4', 'Cas complexes', 'Aucun délai n’est publié sur cette page'],
        ['5', 'Issue / réexamen', 'Aucun délai n’est publié sur cette page'],
      ],
    },
    {
      title: 'Issues et escalade',
      body: [
        'Les issues possibles comprennent des conseils, des corrections de bogues, une aide relative aux droits d’accès ou une réponse écrite. Apple examine les demandes de remboursement de l’App Store. Google Play examine les demandes de remboursement effectuées dans les 48 heures suivant un prélèvement. Passé ce délai, c’est Nutree qui les examine. Nutree ne publie pas de promesse de remboursement qui lui soit propre pour Paddle ; voir les Conditions d’achat de Paddle. La présente page n’ajoute pas de promesse de remboursement de Nutree pour VietQR.',
        'Vous pouvez demander un réexamen en présentant de nouveaux éléments. Vous pouvez également saisir les autorités de protection des consommateurs ou les tribunaux conformément au droit vietnamien. Les droits des consommateurs auxquels il est impossible de renoncer ne sont pas limités par la présente politique.',
      ],
    },
  ],
};
