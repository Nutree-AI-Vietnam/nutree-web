import { referencesWithSupports } from '../../../app/(vi)/research/research-content';
import type { IntlPagesContent } from '../types';

export const research: IntlPagesContent['research'] = {
  title: 'Science et sources | Nutree',
  description:
    'Les estimations nutritionnelles de Nutree s’appuient sur des articles évalués par les pairs, des références de santé publique et des règles de produit documentées. Cette page présente les sources, les formules et les limites.',
  copy: {
    eyebrow: 'Transparence des preuves',
    title: 'Science et sources',
    summary:
      'Les estimations nutritionnelles de Nutree s’appuient sur des articles évalués par les pairs, des références de santé publique et des règles de produit documentées. Cette page présente les sources, les formules et les limites.',
    reviewed: 'Dernière révision : 29 août 2026',
    contents: 'Sur cette page',
    methodology: 'Comment Nutree estime vos objectifs',
    sequence: [
      { title: 'Profil', detail: 'Vous fournissez les données de profil utilisées pour les estimations.' },
      { title: 'BMR estimé', detail: 'Nutree estime la dépense énergétique au repos ; il ne mesure pas le métabolisme.' },
      { title: 'Niveau d’activité de base', detail: 'Un multiplicateur de métier/activité forme la base. Le mouvement que vous enregistrez est traité à part.' },
      { title: 'Ajustement selon l’objectif', detail: 'L’appli applique à l’estimation une règle de produit propre à chaque objectif.' },
      { title: 'Répartition des macros', detail: 'Les règles de protéines et de lipides sont fixées en premier ; les calories cibles restantes vont aux glucides.' },
      { title: 'Redistribution hebdomadaire', detail: 'Les jours précédents enregistrés peuvent relever ou abaisser les objectifs suivants. Demain ne revient pas au plan quotidien d’origine.' },
    ],
    sections: [
      {
        id: 'estimates',
        title: 'Des estimations, pas des mesures',
        paragraphs: [
          'Lorsque le pourcentage de masse grasse n’est pas disponible, Nutree utilise l’équation de Mifflin–St Jeor. Lorsqu’il l’est, Nutree utilise comme estimation alternative un calcul de Katch–McArdle à partir de la masse maigre. Aucun des deux résultats n’est une mesure directe du métabolisme, et Nutree ne prétend pas qu’une des deux branches soit plus précise pour tout le monde.',
          'Le niveau de base utilise aussi un multiplicateur de métier/activité pour l’activité hors exercice. Le mouvement que vous enregistrez est comptabilisé séparément, au lieu de relever ce niveau de base.',
        ],
      },
      {
        id: 'macros',
        title: 'Macros et calories affichées',
        paragraphs: [
          'Nutree commence les objectifs de macros par des règles de protéines fondées sur le poids corporel, applique des règles de lipides, puis affecte les calories cibles restantes aux glucides. La littérature publiée en nutrition sportive apporte un contexte utile pour les protéines et les glucides, mais elle ne valide pas chaque seuil ni chaque résultat du produit.',
          'Les calories du moteur nutritionnel sont déduites des grammes de macros après arrondi à une décimale. Ce sont des estimations, qui peuvent différer des étiquettes alimentaires, des bases de données et des mesures en laboratoire.',
        ],
      },
      {
        id: 'weekly',
        title: 'Adaptation hebdomadaire',
        paragraphs: [
          'Le poids évolue selon le déséquilibre énergétique moyen sur des jours et des semaines, pas selon une seule journée parfaite. C’est pourquoi Nutree utilise un budget calorique hebdomadaire. Manger moins en début de semaine peut relever les objectifs quotidiens suivants ; manger plus peut les abaisser. Demain ne revient pas au plan quotidien d’origine.',
          'Les essais portant sur des schémas hebdomadaires inégaux chez des adultes en surpoids montrent une perte de poids similaire à celle d’un régime quotidien uniforme. Ils ne testent pas la règle de répartition des calories restantes de Nutree. Nutree garde les protéines fixes, ajuste glucides et lipides dans les limites de l’appli, et peut appliquer un plancher fondé sur le BMR. Ce sont des garde-fous du produit, pas un traitement clinique ni un protocole de cyclage des glucides.',
        ],
      },
      {
        id: 'bmi',
        title: 'IMC : contexte et limites',
        paragraphs: [
          'L’IMC est une mesure de dépistage et de classification fondée sur le poids et la taille. Ce n’est ni un diagnostic ni une mesure directe de la masse grasse.',
          'L’interprétation peut varier selon la composition corporelle, l’âge, la grossesse, la population et le contexte clinique. Utilisez-le comme un élément de contexte parmi d’autres, pas comme une conclusion de santé individuelle.',
        ],
      },
    ],
    detailsTitle: 'Détails du calcul : règles de produit de Nutree',
    details: [
      'Le calcul complet du TDEE applique des ajustements selon l’objectif de −300 kcal pour la sèche, +300 kcal pour la prise de masse et 0 kcal pour la recomposition.',
      'Le calcul complet du TDEE ne fixe pas d’objectif inférieur au BMR estimé ni au minimum de l’appli selon le sexe : 1 200 kcal pour les profils féminins et 1 500 kcal pour les profils masculins.',
      'Les bornes de protéines, de lipides et de glucides, les plafonds de variation quotidienne et le plancher de 85 % de l’objectif quotidien standard fondé sur le BMR sont des garde-fous d’implémentation. Ce ne sont pas des prescriptions cliniques et ils ne sont pas validés par les preuves pour chaque personne.',
    ],
    detailsNote: 'Ces valeurs décrivent le comportement actuel de l’appli et peuvent changer. Elles ne doivent pas être lues comme un conseil médical.',
    referencesTitle: 'Sources',
    referencesIntro:
      'Ces sources de référence apportent un contexte aux affirmations limitées ci-dessus. Elles ne valident pas toutes les règles de produit de Nutree.',
    references: referencesWithSupports({
      who: 'Contexte du dépistage et de la classification par IMC ; l’IMC n’est ni un diagnostic ni une mesure directe de la masse grasse.',
      yepes: 'Contexte sur les outils d’enquête de corpulence par images ; cela ne fait pas de l’IMC ni des estimations à partir d’images un diagnostic.',
      mifflin: 'Contexte de l’équation prédictive de Mifflin–St Jeor.',
      hall: 'Contexte : l’évolution du poids suit le déséquilibre énergétique moyen dans le temps, pas une seule journée parfaite. Cela ne valide ni la règle de répartition des calories restantes de Nutree ni ses plafonds quotidiens.',
      morton: 'Contexte sur l’apport en protéines ; cela ne valide pas toutes les règles de macros de Nutree.',
      kerksick: 'Contexte large de nutrition sportive, pas une validation des objectifs exacts de Nutree.',
      helms: 'Contexte pour des rythmes hebdomadaires prudents de perte de graisse (environ 0,5 à 1 % du poids corporel) et pour fixer d’abord les protéines, les calories restantes allant aux glucides et aux lipides. Cela ne valide ni la redistribution des calories restantes de Nutree ni ses plafonds quotidiens exacts.',
      harvie: 'Contexte : un schéma alimentaire hebdomadaire inégal peut produire une perte de poids similaire à celle d’un régime quotidien uniforme chez des adultes en surpoids. Cela ne teste pas la redistribution des calories restantes de Nutree.',
      burke: 'Contexte sur les glucides pour l’entraînement et la compétition.',
      trexler: 'Contexte sur les composantes du TDEE et l’adaptation métabolique ; cela ne valide pas la redistribution de Nutree.',
    }),
    disclaimerTitle: 'Avertissement médical',
    disclaimer:
      'Les résultats de Nutree sont des estimations à visée pédagogique, et non un avis médical, un diagnostic ou un plan de traitement. Parlez-en à un professionnel de santé qualifié si vous avez une pathologie, si vous êtes enceinte, si vous avez des antécédents de trouble du comportement alimentaire, des besoins liés à un traitement médicamenteux, ou si vous avez besoin d’un objectif inférieur au plancher affiché dans l’appli.',
    sourceLink: 'Ouvrir la source',
  },
};
