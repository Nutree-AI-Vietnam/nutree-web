import type { DeleteAccountCopy } from '../../delete-account-content';

export const deleteAccount: DeleteAccountCopy = {
  title: 'Supprimer votre compte Nutree',
  description:
    'Comment supprimer un compte Nutree dans l’application, ce que ce site web ne fait pas, et le fait que la suppression ne résilie pas un abonnement souscrit auprès d’une boutique.',
  heading: 'Supprimer votre compte Nutree',
  limitation:
    'Cette page explique la commande de suppression existante dans l’application et la manière de contacter Nutree. Elle n’envoie aucune demande de suppression, n’appelle aucun point de terminaison de suppression et ne promet pas que les données seront effacées à une date donnée. Un simple guide ne satisfait pas une règle de boutique exigeant une page web sur laquelle la personne peut réellement demander la suppression de son compte et de ses données.',
  stepsTitle: 'Dans l’application Nutree',
  steps:
    'Ouvrez Paramètres, puis Gestion du compte, puis Supprimer le compte. Cette commande dans l’application est la procédure de suppression que Nutree publie actuellement.',
  subscriptionTitle: 'Abonnements',
  subscription:
    'La suppression du compte Nutree n’annule pas un abonnement facturé par l’Apple App Store, Google Play ou une autre boutique. Résiliez cet abonnement auprès de la boutique qui vous a facturé. Les étapes de résiliation publiées figurent sur la page d’annulation.',
  photos:
    'Les photos de repas sont conservées pour l’historique des repas. Cette page n’indique pas de date à laquelle ces photos ou d’autres données du compte sont effacées.',
  contactTitle: 'Demander de l’aide',
  contact:
    'Ce site web ne peut pas supprimer le compte à votre place. Vous pouvez écrire à l’adresse d’assistance publiée ou envoyer un message sur le chat Facebook Messenger publié pour demander de l’aide. Une réponse ne constitue pas une promesse que les données ont été effacées.',
  messengerLabel: 'Facebook Messenger',
  cancellationLabel: 'Annulation',
  cancellationHref: '/fr/cancellation',
  faqLabel: 'FAQ',
  faqHref: '/fr/faq',
};
