import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const pricing: LegalPageContent = {
  title: 'Politique tarifaire',
  description:
    'Comment les prix des abonnements Nutree sont communiqués et confirmés. Les montants exacts sont affichés dans l’application avant que vous ne payiez.',
  toc: 'Table des matières',
  backHome: 'Retour à l’accueil',
  home: 'Accueil',
  copyright: 'Nutree. Tous droits réservés.',
  links: { privacy: 'Politique de confidentialité', terms: 'Conditions d’utilisation' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'À propos de cette politique',
      body: [
        `Document 03/2026/CSG-NT. La présente Politique tarifaire s’applique aux abonnements numériques Nutree proposés au Vietnam par ${LEGAL_COMPANY.legalNameEn} (nom commercial : ${LEGAL_COMPANY.tradeName}).`,
        `Numéro d’immatriculation de l’entreprise : ${LEGAL_COMPANY.taxId}. Adresse du siège : ${LEGAL_COMPANY.addressEn}. Site web : ${LEGAL_COMPANY.websiteDisplay}. Assistance : ${LEGAL_COMPANY.email}.`,
        'Elle est élaborée en référence aux règles vietnamiennes en matière de prix, de protection des consommateurs et de commerce électronique.',
        'Les achats s’effectuent par achat intégré Apple, achat intégré Google Play, paiement web Paddle ou virement bancaire VietQR unique.',
      ],
    },
    {
      title: 'Où les prix sont indiqués',
      body: [
        'La présente page de politique ne fixe pas le prix. Le paiement VietQR en vietnamien sur ce site web affiche le montant annuel sur cet écran avant que vous n’effectuiez le virement. Apple affiche son montant sur la feuille de confirmation d’Apple. Google Play affiche son montant dans Google Play. Paddle affiche son montant dans le paiement Paddle. Le montant que vous confirmez sur l’écran que vous utilisez est le montant de cet achat.',
      ],
    },
    {
      title: 'Types d’offres',
      body: [
        'Apple, Google Play et Paddle peuvent proposer des offres à renouvellement automatique. Le nom de l’offre, sa durée et son prix apparaissent sur ce canal avant que vous ne confirmiez. La présente page ne répertorie pas ces prix.',
        'Le paiement VietQR sur le site web propose une seule offre : un virement annuel unique. Il ne propose pas d’offre VietQR mensuelle. VietQR ne se renouvelle pas automatiquement. Pour savoir comment résilier une offre à renouvellement : [Annulation et remboursements](/fr/cancellation).',
      ],
    },
    {
      title: 'Ce que vous obtenez après l’achat',
      body: [
        'Une fois le paiement confirmé, votre compte débloque les fonctionnalités payantes décrites sur l’écran d’achat au moment de votre transaction, par exemple la planification nutritionnelle personnalisée, les outils de suivi et d’analyse des repas, le suivi de la progression et d’autres fonctionnalités de Nutree que nous publions.',
        'La liste exacte des fonctionnalités est affichée avant que vous ne confirmiez. Nous pouvons améliorer ou remplacer des fonctionnalités au fil du temps sans retirer l’accès payant principal pour une période que vous avez déjà payée, sauf lorsqu’une modification est nécessaire pour des raisons de sécurité, de droit, de règles de plateforme ou pour un motif technique légitime. Nous vous informerons des modifications qui vous affectent de manière substantielle.',
      ],
    },
    {
      title: 'Prix affiché et montant final facturé',
      body: [
        'Chaque canal affiche le montant avant que vous ne confirmiez. Apple l’affiche pour un achat intégré Apple, Google Play pour un achat Google Play, Paddle dans le paiement Paddle, et VietQR sous la forme du montant du virement unique.',
        'Le montant que vous confirmez sur ce canal est le montant de cet achat. La présente page ne publie pas le prix. L’affichage des taxes ou de la devise suit celui de ce canal.',
      ],
    },
    {
      title: 'Codes promotionnels, parrainages et offres spéciales',
      body: [
        'Nutree peut autoriser un code promotionnel ou un code de parrainage avant l’achat, ou proposer une offre à durée limitée ou mener une expérimentation tarifaire.',
        'Chaque programme a ses propres conditions d’éligibilité, sa durée, son public, ses limites d’utilisation et sa remise. Les offres ne peuvent pas être échangées contre de l’argent, ne sont pas cumulables sauf indication contraire de notre part, et peuvent être refusées si elles sont expirées, inéligibles, déjà utilisées ou détournées.',
        'Si une offre modifie le montant que vous payez, ce montant apparaît toujours sur le canal que vous confirmez (Apple, Google Play, Paddle ou l’écran VietQR) avant que vous ne payiez.',
      ],
    },
    {
      title: 'Renouvellement automatique et modifications de prix',
      body: [
        'Les achats effectués via Apple, Google Play et Paddle peuvent se renouveler jusqu’à ce que vous résiliiez sur ce canal. Tout prélèvement suivant est celui que ce canal indique. VietQR ne se renouvelle pas automatiquement. La présente page ne fixe pas de prix de renouvellement.',
        'Nous pouvons ajuster les prix pour les cycles futurs. Lorsque la plateforme l’exige, vous en serez informé et il pourra vous être demandé d’accepter le nouveau prix. Nous ne facturerons pas de supplément pour la part d’un cycle que vous avez déjà payée.',
        'Un prix affiché à un moment donné n’est pas une promesse qu’il ne changera jamais. Les prix promotionnels ne s’appliquent que dans les conditions publiées pour l’offre concernée.',
      ],
    },
    {
      title: 'Si un prix semble erroné',
      body: [
        'Si l’écran de Nutree et le montant de confirmation sur Apple, Google Play, Paddle ou l’écran VietQR diffèrent, vérifiez le montant sur ce canal avant de confirmer.',
        `Si un prélèvement effectué vous semble erroné, contactez [Facebook Messenger](https://m.me/1019820571221637) ou ${LEGAL_COMPANY.email} en joignant le reçu de ce canal. Voir [Paiement](/fr/payment) et [Annulation et remboursements](/fr/cancellation).`,
      ],
    },
    {
      title: 'Contact',
      body: [
        `Questions sur la présente Politique tarifaire : ${LEGAL_COMPANY.legalNameEn} ; e-mail ${LEGAL_COMPANY.email} ; site web ${LEGAL_COMPANY.websiteDisplay}.`,
        'Voir aussi : [Politique de paiement](/fr/payment) · [Annulation et remboursements](/fr/cancellation) · [Réclamations](/fr/complaints).',
      ],
    },
    {
      title: 'Entrée en vigueur et mises à jour',
      body: [
        `La présente politique entre en vigueur le ${LEGAL_COMPANY.effectiveDate}, version ${LEGAL_COMPANY.version}, pour le produit Nutree fourni par ${LEGAL_COMPANY.tradeName}.`,
        'Nous publions la présente politique sur notre site web officiel et/ou dans l’application. En cas de modification substantielle, nous mettrons à jour la date d’entrée en vigueur et vous en informerons de manière appropriée avant que la modification ne s’applique, sauf si la loi impose un effet immédiat.',
        'Lorsque la présentation des prix ou les conditions de facturation changent de manière substantielle, nous mettons à jour la présente politique et, si nécessaire, les écrans d’achat intégrés à l’application.',
      ],
    },
  ],
};
