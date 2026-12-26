import type { LegalPageContent } from '../../legal-content';

export const privacy: LegalPageContent = {
  title: 'Politique de confidentialité',
  description:
    'Comment Nutree collecte, utilise, partage, conserve et protège les données personnelles telles que les journaux de repas, les photos et les informations de compte.',
  toc: 'Table des matières',
  backHome: 'Retour à l’accueil',
  home: 'Accueil',
  copyright: 'Nutree. Tous droits réservés.',
  links: { privacy: 'Politique de confidentialité', terms: 'Conditions d’utilisation' },
  tableHeaders: ['Destinataire', 'Finalité', 'Données concernées'],
  effectiveDate: '13 juillet 2026',
  updatedDate: '26 décembre 2026',
  version: '3.0',
  sections: [
    {
      title: 'Introduction',
      body: [
        'La présente Politique explique comment NUTREE AI VIETNAM JOINT STOCK COMPANY (« Nutree », « nous » ou « notre ») collecte, utilise, partage, conserve et protège les données personnelles lorsque vous utilisez Nutree.',
        'La présente Politique est une notice d’information sur la confidentialité et ne constitue pas, en elle-même, un consentement à chaque activité de traitement. Lorsque le consentement est requis, Nutree vous demandera, ou demandera à votre parent ou représentant légal, une confirmation distincte, claire et propre à chaque finalité.',
      ],
    },
    {
      title: 'Informations que nous collectons',
      body: [
        'Données de compte et d’identité : nom, adresse e-mail, identifiant de connexion, identifiant d’utilisateur, statut du compte et échanges avec l’assistance.',
        'Données relatives à l’âge et au représentant légal : tranche d’âge, statut d’éligibilité, coordonnées du parent ou représentant légal, lien de parenté, portée du consentement, version de la politique, horodatage du consentement, méthode de vérification et trace du retrait du consentement lorsque cela est requis.',
        'Données de profil et données liées à la santé : taille, poids, niveau d’activité, objectifs de santé ou de nutrition, préférences alimentaires, restrictions, historique nutritionnel et données de progression.',
        'Données de repas et de contenu : photos de repas, journaux alimentaires, ingrédients, portions, horodatages, calories, macronutriments, micronutriments, corrections et notes que vous saisissez.',
        'Données relatives à l’appareil et données techniques : type d’appareil, système d’exploitation, version de l’application, diagnostics, journaux de plantage, jetons de notifications push et événements d’analyse de produit limités.',
        'Les données d’Apple Santé ou d’une plateforme similaire ne sont collectées qu’après que vous avez autorisé l’accès via le système d’exploitation, et uniquement pour les fonctionnalités que vous choisissez d’utiliser.',
      ],
    },
    {
      title: 'Données personnelles sensibles',
      body: [
        'Nutree traite certaines données pouvant être considérées comme des données personnelles sensibles, notamment les informations de santé, le poids, la taille, le niveau d’activité, les objectifs de santé, l’historique nutritionnel, les photos de repas et les données déduites de ces informations.',
        'Avant de traiter des données sensibles lorsque le consentement est requis, Nutree explique la nature sensible des données, les finalités d’utilisation, les destinataires concernés et la manière de retirer son consentement.',
        'Nutree limite l’accès aux données sensibles, applique des garanties appropriées et n’utilise pas les données de santé des enfants à des fins de publicité comportementale.',
      ],
    },
    {
      title: 'Consentement et bases juridiques',
      body: [
        'Nutree traite des données pour fournir le service, maintenir la sécurité, respecter ses obligations légales, répondre aux demandes et soutenir les activités légitimes d’exploitation du produit lorsque la loi le permet.',
        'Nutree demande un consentement distinct lorsque celui-ci est requis pour les données de santé, le traitement par IA et le traitement d’images, l’importation depuis Apple Santé, l’analyse facultative ou la relecture de session, ainsi que les communications marketing.',
        'Le consentement n’est pas recueilli au moyen de cases précochées. Lorsque Nutree enregistre un consentement, elle conserve la version de la politique acceptée, la portée, l’heure et la méthode de vérification afin que ce choix puisse être démontré puis retiré ultérieurement.',
      ],
    },
    {
      title: 'Comment nous utilisons les informations',
      body: [
        'Fournir l’analyse de photos de repas, le suivi alimentaire, les estimations nutritionnelles, le suivi de la progression et des suggestions de repas personnalisées.',
        'Créer et gérer les comptes, confirmer l’éligibilité, gérer les procédures de consentement du représentant légal, traiter les abonnements et fournir une assistance.',
        'Améliorer la fiabilité de l’application, mesurer les performances des fonctionnalités, diagnostiquer les erreurs, prévenir les abus et respecter les exigences légales et celles des plateformes.',
        'Envoyer des messages de service, des rappels, des mises à jour de progression et, de manière facultative, des communications marketing uniquement lorsque cela est autorisé.',
        'Nous ne vendons pas de données personnelles et n’utilisons pas les données de santé, les données de mineurs ou les données nutritionnelles sensibles à des fins de publicité comportementale.',
      ],
    },
    {
      title: 'Services tiers',
      body: [
        'Nutree ne recourt à des prestataires de services que pour les finalités nécessaires au fonctionnement de l’Application. Cette liste doit correspondre aux SDK, aux services back-end et aux sous-traitants effectivement utilisés en production.',
      ],
      table: [
        ['Fournisseur d’authentification, y compris Firebase Auth s’il est activé', 'Connexion au compte et gestion des identités', 'Adresse e-mail, identifiant d’utilisateur, identifiants d’authentification'],
        ['Fournisseur d’IA, tel que Gemini, OpenAI ou un autre fournisseur configuré', 'Analyse d’images ou de textes de repas', 'Photos de repas, descriptions de repas et contexte nutritionnel nécessaires à la requête'],
        ['Stockage d’objets ou hébergement d’images, tel que Cloudinary ou un stockage cloud', 'Stockage des photos de repas et des ressources associées', 'Photos de repas, URL d’images, métadonnées de stockage'],
        ['RevenueCat, Apple App Store, Google Play et Paddle (commerçant de référence pour le paiement web de Nutree)', 'Gestion des abonnements et vérification des achats', 'Identifiant d’utilisateur de l’application, statut d’achat, métadonnées de transaction'],
        ['PostHog ou fournisseur d’analyse de produit', 'Analyse de produit ; relecture de session uniquement lorsqu’elle est activée et licite', 'Événements d’utilisation, informations sur l’appareil, données de session masquées'],
        ['Sentry ou fournisseur de surveillance des erreurs', 'Diagnostics de plantages et d’erreurs', 'Journaux de plantage, informations sur l’appareil, données de diagnostic épurées'],
        ['Apple Santé ou API de santé de la plateforme', 'Importation de données de santé/d’activité autorisées par l’utilisateur', 'Uniquement les types de données approuvés par l’utilisateur dans l’écran d’autorisation du système d’exploitation'],
        ['Fournisseurs de données alimentaires, de traduction, de back-end, de cloud et de bases de données', 'Validation des aliments, traduction, traitement principal, stockage et diffusion', 'Données nécessaires à la fonctionnalité demandée ou à la fonction d’infrastructure'],
      ],
    },
    {
      title: 'Traitement par IA et traitement d’images',
      body: [
        'Lorsque vous scannez ou décrivez un repas, Nutree peut envoyer l’image, le texte et le contexte nutritionnel pertinent à son fournisseur d’IA configuré afin d’identifier les aliments et d’estimer leur valeur nutritionnelle.',
        'Les résultats de l’IA sont des estimations. Vous pouvez consulter, corriger ou supprimer des entrées de repas dans l’Application. Nutree ne présente pas les résultats de l’IA comme des conseils médicaux. Les calories, les macronutriments et les objectifs quotidiens que Nutree calcule à partir d’informations de santé ou de nutrition sont des estimations. Ils ne constituent ni une mesure clinique ni un conseil médical.',
        'Nutree alignera les paramètres des fournisseurs, les contrats, les durées de conservation et la présente Politique. Si Nutree utilise des données pour l’entraînement de modèles au-delà de la fourniture du service, elle demandera un consentement distinct lorsque cela est requis.',
        'Les photos de repas et les journaux d’IA ne sont conservés que dans la mesure nécessaire à l’historique des repas, à l’assistance, à la sécurité, au respect des obligations légales et aux procédures de suppression décrites dans la présente Politique.',
      ],
    },
    {
      title: 'Analyse et relecture de session',
      body: [
        'Nutree peut recourir à des outils d’analyse pour comprendre l’utilisation du produit et améliorer sa fiabilité. L’analyse préalable au consentement, lorsqu’elle est utilisée, se limite à ce qui est nécessaire et ne doit pas permettre d’identifier un utilisateur enfant.',
        'La relecture de session est désactivée pour les utilisateurs de moins de 18 ans. Pour tous les utilisateurs, Nutree masque les champs sensibles, les photos de repas, le poids, les objectifs, les écrans de paiement et tout autre contenu sensible lorsque des outils de relecture ou de diagnostic sont utilisés.',
        'Nutree n’utilise pas les données de santé, les données des enfants ni les données nutritionnelles sensibles pour de la publicité comportementale, des audiences similaires ou des finalités publicitaires comparables.',
      ],
    },
    {
      title: 'Confidentialité des enfants',
      body: [
        'Nutree est destinée aux utilisateurs âgés de 16 ans et plus. Nutree n’autorise pas les utilisateurs de moins de 16 ans à créer un compte ou à utiliser l’App. Selon le droit vietnamien, une personne de moins de 16 ans est un enfant.',
        'Un parent ou représentant légal peut demander l’accès, la rectification, l’exportation, la limitation ou la suppression des données d’un mineur, retirer le consentement, ou demander la fermeture du compte via l’App ou à privacy@nutreeai.com.',
        'Si Nutree apprend qu’elle a collecté des données d’un utilisateur de moins de 16 ans, elle limitera ou cessera le traitement et supprimera les données conformément au droit applicable.',
        'Pour les utilisateurs situés en dehors du Vietnam, Nutree applique les seuils d’âge et les exigences de consentement parental locaux. Si Nutree apprend qu’elle a collecté des données d’un utilisateur non éligible sans l’autorisation requise, elle limitera ou cessera le traitement et supprimera les données conformément à la loi applicable.',
      ],
    },
    {
      title: 'Conservation des données',
      body: [
        'Nutree conserve les données personnelles tant que votre compte est actif et aussi longtemps que nécessaire pour fournir le service, respecter la loi, résoudre les litiges, faire appliquer les conditions, maintenir la sécurité ou prouver l’historique des consentements.',
        'Lorsque vous supprimez votre compte, Nutree supprime ou dépersonnalise les données de compte actives, les journaux de repas et les photos conformément à sa procédure de suppression. Les sauvegardes, les journaux de sécurité, les enregistrements de paiement et les copies détenues par les prestataires peuvent suivre des calendriers de conservation distincts lorsque cela est nécessaire pour des raisons juridiques ou techniques.',
        'Les enregistrements de consentement peuvent être conservés lorsque cela est nécessaire pour démontrer qu’un consentement a été obtenu, modifié ou retiré.',
      ],
    },
    {
      title: 'Vos droits',
      body: [
        'Selon la loi applicable, vous pouvez demander l’accès, la rectification, l’exportation, la limitation, la suppression de vos données personnelles, vous y opposer ou retirer votre consentement.',
        'Un parent ou représentant légal peut exercer ces droits au nom d’un enfant après que Nutree a vérifié l’identité et la qualité du demandeur.',
        'Vous pouvez adresser vos demandes via l’Application ou en contactant privacy@nutreeai.com. Nutree répondra dans le délai prévu par la loi applicable.',
      ],
    },
    {
      title: 'Sécurité des données',
      body: [
        'Nutree utilise le chiffrement HTTPS/TLS en transit, des contrôles d’accès, des garanties offertes par les prestataires, une surveillance et des contrôles opérationnels conçus pour protéger les données personnelles.',
        'Nutree s’efforce de limiter les données sensibles dans les journaux, les diagnostics, les outils d’analyse et les procédures d’assistance. La surveillance des erreurs doit épurer les adresses e-mail, les valeurs de santé, les descriptions de repas, les URL d’images et les contenus sensibles similaires lorsque cela est réalisable.',
        'Aucun système n’est totalement sûr. Si un incident de données exige une notification, Nutree informera les utilisateurs, représentants légaux ou autorités concernés, conformément à la loi applicable.',
      ],
    },
    {
      title: 'Utilisateurs internationaux et transferts',
      body: [
        'Nutree est exploitée par NUTREE AI VIETNAM JOINT STOCK COMPANY. Les données peuvent être traitées au Vietnam et dans d’autres régions où nos prestataires de cloud, d’IA, d’analyse, de paiement, d’assistance ou d’infrastructure exercent leurs activités.',
        'Si vous vous trouvez dans l’UE/EEE ou au Royaume-Uni, le RGPD ou le RGPD britannique s’applique. Nutree traite les données personnelles sur ces bases juridiques, comme décrit dans la présente Politique : exécution d’un contrat pour fournir le service et les abonnements ; consentement, lorsque la présente Politique le demande ; intérêts légitimes liés à la sécurité et au fonctionnement du produit lorsque la loi le permet ; et obligation légale. Les données de santé, de nutrition et les données connexes sont des données de catégorie particulière et sont traitées sur la base de votre consentement explicite, que vous pouvez retirer. Vous pouvez demander l’accès, la rectification, l’effacement, la limitation, la portabilité ou vous opposer au traitement, et vous pouvez retirer votre consentement. Vous pouvez également introduire une réclamation auprès de votre autorité de contrôle locale. Les transferts de données personnelles hors de l’EEE ou du Royaume-Uni reposent sur des garanties appropriées telles que les clauses contractuelles types.',
        'L’âge auquel une personne peut consentir à des services numériques varie selon les pays et se situe généralement entre 13 et 16 ans. Lorsque le droit local exige le consentement parental en dessous de cet âge, ce consentement est requis. L’âge minimum fixé par Nutree pour créer un compte ou utiliser l’App est de 16 ans.',
        'Si vous vous trouvez dans un autre pays, notamment Singapour, la Thaïlande, l’Australie, le Canada, le Japon, la Corée ou le Brésil, vous pouvez disposer de droits en vertu du droit local, notamment la PDPA de Singapour, la PDPA de Thaïlande, la LGPD ou des règles similaires. Vous pouvez exercer ces droits via l’App ou en écrivant à privacy@nutreeai.com.',
        'Les utilisateurs enfants aux États-Unis peuvent nécessiter un consentement parental vérifiable au titre du COPPA lorsque celui-ci s’applique. Lorsque des garanties transfrontalières, des sous-traitants ultérieurs ou des mentions locales sont requis, Nutree conservera la documentation et les informations appropriées.',
      ],
    },
    {
      title: 'Données de santé des consommateurs aux États-Unis',
      body: [
        'Cette section s’applique aux utilisateurs situés aux États-Unis, y compris au titre de la loi My Health My Data de l’État de Washington et de lois similaires sur les données de santé des consommateurs au Nevada, dans le Connecticut et dans d’autres États.',
        'Les données liées à la santé collectées par Nutree comprennent les journaux alimentaires, les photos de repas, le poids et d’autres mesures corporelles, le niveau d’activité, les objectifs de santé ou de nutrition, les préférences et restrictions alimentaires, l’historique nutritionnel, les données de progression et les informations de santé que vous saisissez, y compris les données Apple Health ou de plateformes similaires que vous autorisez.',
        'Nutree utilise ces données pour fournir l’analyse des repas, le suivi alimentaire, les estimations nutritionnelles, le suivi des progrès, les suggestions de repas personnalisées, la gestion du compte et de l’abonnement, l’assistance, la sécurité et le respect de la loi, comme décrit dans la présente Politique.',
        'Nutree ne partage ces données qu’avec les catégories de prestataires indiquées dans Services tiers : authentification, analyse des repas par IA, stockage d’images, traitement des abonnements et des paiements, analytique produit, surveillance des erreurs, API de santé de la plateforme que vous autorisez, et prestataires d’aliments, de traduction, de backend, de cloud et de bases de données. Le partage est limité à ce qui est nécessaire pour faire fonctionner Nutree. Nutree ne vend pas les données de santé des consommateurs ni d’autres données personnelles.',
        'Vous pouvez demander l’accès à ces données ou leur suppression, ou retirer votre consentement, via l’App, en écrivant à privacy@nutreeai.com, ou en suivant les étapes de suppression du compte sur https://nutreeai.com/fr/delete-account.',
      ],
    },
    {
      title: 'Modifications de la Politique',
      body: [
        'Nutree peut mettre à jour la présente Politique pour refléter des évolutions du produit, de la technologie, du droit ou de l’exploitation.',
        'Si une modification affecte de manière substantielle les enfants, les données sensibles ou un traitement nécessitant un consentement, Nutree demandera un nouveau consentement lorsque la loi l’exige, au lieu de s’appuyer uniquement sur la poursuite de l’utilisation.',
      ],
    },
    {
      title: 'Contact',
      body: [
        'Pour toute question ou demande relative à la confidentialité, contactez NUTREE AI VIETNAM JOINT STOCK COMPANY à l’adresse privacy@nutreeai.com.',
        'Les notifications juridiques peuvent être envoyées à l’adresse legal@nutreeai.com. Nutree pourra publier des informations complémentaires sur l’immatriculation de la société, son adresse et ses canaux de demande dans l’Application ou sur son site web au fur et à mesure de leur finalisation.',
      ],
    },
  ],
};
