import type { TranslationStrings } from '../../translations';

export const faq: TranslationStrings['faq'] = {
  pageTitle: 'Foire aux questions',
  pageDescription:
    'Trouvez les réponses aux questions courantes sur Nutree : suivi des repas, abonnements, suppression de compte, langues et moyens de contacter l’assistance.',
  sections: [
    {
      title: 'Pour commencer',
      items: [
        {
          question: 'Qu’est-ce que Nutree AI ?',
          answer: 'Nutree est un assistant nutritionnel doté d’IA qui suit vos macronutriments, planifie vos repas et adapte automatiquement vos objectifs quotidiens. Ce n’est pas un simple compteur de calories : il comprend vos objectifs et ajuste votre budget hebdomadaire pour que vous restiez sur la bonne voie au fil de votre quotidien.',
        },
        {
          question: 'Comment créer un compte ?',
          answer: 'Téléchargez l’application Nutree, puis connectez-vous avec votre compte Google ou Apple. Aucune adresse e-mail ni aucun mot de passe n’est nécessaire.',
        },
        {
          question: 'Quelles langues Nutree prend-elle en charge ?',
          answer: 'L’application Nutree prend en charge 16 langues : l’anglais, le vietnamien, l’espagnol, le français, l’allemand, le japonais, le chinois simplifié, le chinois traditionnel, le coréen, le thaï, l’indonésien, le malais, le russe, le khmer, le birman et l’arabe. Les pages principales de nutreeai.com sont disponibles dans ces 16 langues ; le blog est en anglais, en vietnamien et en japonais.',
        },
      ],
    },
    {
      title: 'Suivi des repas',
      items: [
        {
          question: 'Comment enregistrer un repas ?',
          answer: 'Vous pouvez enregistrer un repas en prenant une photo, en scannant un code-barres ou en décrivant votre repas en texte libre. L’IA décompose les ingrédients et calcule automatiquement les macronutriments.',
        },
        {
          question: 'Quelle est la précision du scan de repas par IA ?',
          answer: 'L’IA analyse chaque ingrédient séparément pour une grande précision. Vous pouvez toujours consulter et modifier les résultats après le scan.',
        },
        {
          question: 'Puis-je modifier un repas après l’avoir scanné ?',
          answer: 'Oui. Touchez un repas enregistré pour modifier les ingrédients, ajuster les portions ou ajouter des éléments manquants.',
        },
        {
          question: 'Que faire si l’IA ne reconnaît pas mon aliment ?',
          answer: 'Utilisez la saisie manuelle de texte pour décrire votre repas. L’IA comprend la plupart des descriptions d’aliments dans les 16 langues de l’application.',
        },
        {
          question: 'Combien de repas puis-je scanner ?',
          answer: 'Votre offre personnalisée comprend des scans par IA illimités, des suggestions de repas et l’ensemble des fonctionnalités.',
        },
      ],
    },
    {
      title: 'Nutrition et objectifs',
      items: [
        {
          question: 'Comment mes objectifs quotidiens sont-ils calculés ?',
          answer: 'Les objectifs quotidiens reposent sur vos mesures corporelles, votre niveau d’activité et votre objectif, à partir de la DEJ (dépense énergétique journalière totale, ou TDEE) et de formules fondées sur des données probantes.',
        },
        {
          question: 'Qu’est-ce que la fonctionnalité de budget hebdomadaire ?',
          answer: 'Vous disposez d’un budget calorique hebdomadaire, et non de sept journées identiques. Manger moins plus tôt dans la semaine peut augmenter vos objectifs quotidiens suivants ; manger plus peut les diminuer. Le lendemain ne revient pas à votre plan quotidien d’origine. Les protéines restent fixes ; les glucides et les lipides peuvent varier. Il s’agit d’une règle de produit propre à Nutree, inspirée du contexte de l’équilibre énergétique hebdomadaire, et non d’un protocole clinique de cycle glucidique.',
        },
        {
          question: 'Puis-je ajuster mes objectifs nutritionnels ?',
          answer: 'Oui. Modifiez votre objectif (sèche, prise de masse ou recomposition) et vos mesures corporelles à tout moment dans Paramètres → Mon plan.',
        },
        {
          question: 'Comment Nutree s’adapte-t-elle quand ma journée change ?',
          answer: 'Automatiquement. Les calories non utilisées ou en excès sont réparties sur les jours restants de la semaine, avec des plafonds d’écart quotidien. Le plan quotidien d’origine sert de référence, il n’est pas une remise à zéro pour le lendemain.',
        },
      ],
    },
    {
      title: 'Suggestions de repas',
      items: [
        {
          question: 'Comment fonctionnent les suggestions de repas par IA ?',
          answer: 'Les suggestions sont générées à partir de vos macronutriments quotidiens restants, de votre préférence de temps de cuisson et des ingrédients disponibles. Chaque suggestion comprend les portions et des recettes pas à pas.',
        },
        {
          question: 'Puis-je obtenir des suggestions dans ma langue ?',
          answer: 'Oui. Les noms de repas, les descriptions et les recettes sont générés dans la langue de l’application que vous avez sélectionnée.',
        },
        {
          question: 'Puis-je filtrer par temps de cuisson ou par ingrédients ?',
          answer: 'Oui. Indiquez le temps de cuisson dont vous disposez et listez les ingrédients que vous avez sous la main avant de générer des suggestions.',
        },
      ],
    },
    {
      title: 'Abonnement et tarifs',
      items: [
        {
          question: 'Nutree propose-t-elle une offre gratuite ?',
          answer: 'Non. Nutree n’a pas d’offre gratuite. Nutree est disponible via des offres Premium personnalisées. Votre prix et vos conditions de facturation sont affichés avant que vous ne vous abonniez.',
        },
        {
          question: 'Qu’est-ce qui est inclus dans une offre personnalisée ?',
          answer: 'Votre offre comprend des scans par IA illimités, des suggestions de repas et l’expérience Nutree complète, adaptée à vos objectifs.',
        },
        {
          question: 'Comment résilier mon abonnement ?',
          answer: 'iOS : Réglages → identifiant Apple → Abonnements → Nutree → Annuler. La suppression de l’application n’interrompt pas la facturation. Android : Google Play → Profil → Paiements et abonnements → Abonnements → Nutree → Annuler. Paiement web Paddle : utilisez le lien « Gérer l’abonnement » figurant dans l’e-mail de la transaction Paddle ou rendez-vous sur paddle.net. VietQR est un virement unique et n’a aucun renouvellement à résilier.',
        },
        {
          question: 'Quand serai-je facturé pour Premium ?',
          answer: 'Uniquement après que vous avez confirmé l’achat sur le canal que vous utilisez. Apple, Google Play, Paddle et le paiement VietQR affichent chacun le montant avant que vous ne confirmiez. Cette page ne publie pas ce prix. VietQR est un virement unique et ne se renouvelle pas automatiquement.',
        },
        {
          question: 'Comment demander un remboursement ?',
          answer: 'Nutree prend en charge un remboursement dans les 14 jours suivant l’achat. Cela couvre les achats VietQR et web, Google Play et l’App Store. Pour les achats App Store, Apple décide du remboursement selon sa propre procédure sur reportaproblem.apple.com. Pour Google Play, demandez le remboursement dans Google Play ; dans les 48 heures suivant un prélèvement, Google examine ces demandes. Après 48 heures, contactez Nutree. Résilier un abonnement Google Play arrête les renouvellements, mais ne rembourse pas à lui seul un prélèvement déjà effectué. Paddle est le commerçant de référence pour le paiement web, et les conditions acheteur sont sur https://www.paddle.com/legal/buyer-terms. Cette référence ne renonce pas à un droit du consommateur auquel la loi n’autorise pas à renoncer. VietQR ne se renouvelle pas automatiquement. Aide : https://m.me/1019820571221637 ou support@nutreeai.com. Étapes publiées : nutreeai.com/fr/cancellation.',
        },
        {
          question: 'Comment restaurer mon achat sur un nouvel appareil ?',
          answer: 'Un abonnement Apple ou Google Play peut être restauré dans l’application Nutree en vous connectant avec le même compte de boutique. Cette réponse n’indique pas qu’un paiement web Paddle ou qu’un virement VietQR soit restauré automatiquement. Si l’accès est absent, contactez https://m.me/1019820571221637 ou support@nutreeai.com.',
        },
      ],
    },
    {
      title: 'Confidentialité et données',
      items: [
        {
          question: 'Mes données alimentaires sont-elles privées ?',
          answer: 'Oui. Vos données sont stockées de manière sécurisée sur nos serveurs cloud. Nutree ne vend pas de données personnelles. Les données ne sont partagées qu’avec les prestataires nécessaires au fonctionnement de Nutree, comme indiqué dans la Politique de confidentialité : https://nutreeai.com/fr/privacy.',
        },
        {
          question: 'Conservez-vous mes photos de repas ?',
          answer:
            'Les photos de repas sont conservées pour votre historique de repas et pour une nouvelle analyse. Ce que ce site web fait et ne fait pas lorsqu’un compte est supprimé est expliqué sur nutreeai.com/fr/delete-account.',
        },
        {
          question: 'Comment supprimer mon compte ?',
          answer:
            'Dans l’application Nutree, ouvrez Paramètres → Gestion du compte → Supprimer le compte. La suppression du compte n’annule pas un abonnement App Store, Google Play ou d’une autre boutique. Ce site web ne supprime pas le compte à votre place et ne donne pas de date d’effacement. Étapes : nutreeai.com/fr/delete-account.',
        },
      ],
    },
    {
      title: 'Dépannage',
      items: [
        {
          question: 'Le scan de repas ne fonctionne pas : que faire ?',
          answer: 'Assurez-vous d’avoir un bon éclairage, tenez votre téléphone stable et gardez l’assiette entière dans le cadre. Si cela échoue toujours, essayez la saisie manuelle de texte.',
        },
        {
          question: 'Mes objectifs quotidiens semblent erronés.',
          answer: 'Vérifiez vos mesures corporelles et votre objectif dans Paramètres → Mon plan. Les objectifs se mettent à jour automatiquement lorsque vous effectuez des modifications.',
        },
        {
          question: 'Comment contacter l’assistance ?',
          answer: 'Écrivez-nous à support@nutreeai.com, envoyez-nous un message sur Facebook Messenger ou suivez-nous sur TikTok @nutree.ai.',
        },
      ],
    },
  ],
};
