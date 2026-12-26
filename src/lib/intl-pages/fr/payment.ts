import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const payment: LegalPageContent = {
  title: 'Politique de paiement',
  description:
    'Comment fonctionnent les achats Nutree via Apple, Google Play, Paddle et VietQR (paiement unique), et ce que ce site web ne restaure pas.',
  toc: 'Table des matières',
  backHome: 'Retour à l’accueil',
  home: 'Accueil',
  copyright: 'Nutree. Tous droits réservés.',
  links: { privacy: 'Politique de confidentialité', terms: 'Conditions d’utilisation' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.1',
  sections: [
    {
      title: 'Champ d’application',
      body: [
        `Nutree est proposée par achat intégré Apple, achat intégré Google Play, paiement web Paddle et virement bancaire VietQR unique. Prestataire : ${LEGAL_COMPANY.legalNameEn}. Adresse : ${LEGAL_COMPANY.addressEn}.`,
      ],
    },
    {
      title: 'Moyen de paiement',
      body: [
        'Achat intégré Apple : vous payez avec le moyen de paiement associé au compte Apple. Apple affiche le montant avant que vous ne confirmiez. Un remboursement dans les 14 jours est pris en charge. Apple décide du remboursement selon sa propre procédure.',
        'Achat intégré Google Play : vous payez avec le moyen de paiement associé au compte Google Play. Google Play affiche le montant avant que vous ne confirmiez. Un remboursement dans les 14 jours est pris en charge.',
        'Paiement web via Paddle : Paddle est le commerçant de référence et affiche le montant dans son paiement. Un remboursement dans les 14 jours suivant un achat par paiement web est pris en charge. Voir les [Conditions acheteur de Paddle](https://www.paddle.com/legal/buyer-terms) et la [politique d’annulation et de remboursement](/fr/cancellation). Cela ne renonce pas à un droit du consommateur auquel le droit applicable n’autorise pas à renoncer.',
        'VietQR : vous virez le montant unique affiché lors du paiement. Il ne se renouvelle pas automatiquement. Un remboursement dans les 14 jours suivant un achat VietQR est pris en charge.',
        `${LEGAL_COMPANY.tradeName} ne conserve pas les numéros de carte complets sur ce site web.`,
      ],
    },
    {
      title: 'Déroulement du paiement',
      body: [
        'Choisissez le canal que vous utilisez. Apple, Google Play, Paddle et l’écran VietQR affichent chacun le montant avant que vous ne confirmiez. La présente page ne publie pas ce montant.',
        'Apple peut demander Face ID, Touch ID ou un mot de passe. Le montant confirmé sur ce canal est le montant de cette transaction.',
        'L’accès est débloqué après une transaction vérifiée et réussie.',
      ],
    },
    {
      title: 'Activation et restauration',
      body: [
        'Un achat finalisé constitue le droit d’accès pour cette transaction. La présente page ne décrit pas d’action de restauration sur le site web et n’indique pas qu’un paiement web Paddle ou qu’un virement VietQR soit restauré automatiquement.',
        `Si l’accès est absent, vérifiez le réseau et l’état dans le canal avec lequel vous avez payé, puis contactez [Facebook Messenger](https://m.me/1019820571221637) ou ${LEGAL_COMPANY.email} en joignant votre reçu.`,
      ],
    },
    {
      title: 'Renouvellement automatique et résiliation',
      body: [
        'Les offres Apple et Google Play se renouvellent jusqu’à leur résiliation dans la boutique concernée. Le paiement web Paddle se renouvelle jusqu’à sa résiliation via Paddle. VietQR ne se renouvelle pas automatiquement.',
        'La suppression de l’application ou d’un compte Nutree n’annule pas un abonnement Apple, Google Play ou Paddle.',
      ],
    },
    {
      title: 'Paiements échoués, en double ou non reconnus',
      body: [
        'Si un paiement échoue, suivez les indications du canal que vous avez utilisé : Apple, Google Play ou Paddle. Un virement VietQR est unique ; s’il n’aboutit pas, le paiement peut afficher à nouveau le montant. La présente page n’ajoute aucun délai pour une nouvelle tentative.',
        `En cas de prélèvement en double ou non reconnu, consultez l’historique du canal qui vous a facturé. Pour un achat Apple, vérifiez également le compte Apple et le Partage familial si quelqu’un d’autre le gère. Contactez ensuite [Facebook Messenger](https://m.me/1019820571221637) ou ${LEGAL_COMPANY.email} en joignant le reçu. N’envoyez pas de numéro de carte complet.`,
      ],
    },
    {
      title: 'Contact',
      body: [
        `Aide au paiement : [Facebook Messenger](https://m.me/1019820571221637) ou ${LEGAL_COMPANY.email}. Voir aussi la [Politique d’annulation et de remboursement](/fr/cancellation).`,
      ],
    },
  ],
};
