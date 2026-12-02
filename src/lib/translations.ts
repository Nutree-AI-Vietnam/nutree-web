import { BLOG_LOCALES } from './blog-locales';
import { isIntlBlogLanguage } from './intl-languages';

export type Locale = 'en' | 'vi';

/** Map nav link href to translated label */
export function getNavLabel(
  href: string,
  nav: { howItWorks: string; features: string; blog: string; purchase: string; download: string },
): string {
  if (href === '/#how-it-works') return nav.howItWorks;
  if (href === '/#features') return nav.features;
  if (href === '/blog') return nav.blog;
  if (href === '/mua-goi') return nav.purchase;
  if (href === '/#download') return nav.download;
  return '';
}

/**
 * Nav link target in the given language. English home anchors stay on /en. On a home page in
 * another language (`intlHome`, such as '/es') the anchors stay on that page; its other links are
 * the English ones, except the blog of a language that has its own (such as '/ja' → '/ja/blog').
 */
export function getNavHref(href: string, locale: Locale, intlHome?: string): string {
  if (intlHome && href.startsWith('/#')) return `${intlHome}${href.slice(1)}`;
  const intlLanguage = intlHome?.slice(1);
  if (href === '/blog' && isIntlBlogLanguage(intlLanguage)) return BLOG_LOCALES[intlLanguage].path;
  if (locale !== 'en') return href;
  if (href === '/blog') return '/en/blog';
  if (href.startsWith('/#')) return `/en${href.slice(1)}`;
  return href;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSection {
  title: string;
  items: FaqItem[];
}

export interface TranslationStrings {
  common: {
    backHome: string;
    home: string;
    appStoreDownloadLabel: string;
    googlePlayDownloadLabel: string;
    startupPartners: string;
    partnerWebsiteLabel: (name: string) => string;
    goToFeature: (index: number) => string;
    dashboardScreenshotAlt: string;
    featureScreenshotAlt: (title: string) => string;
    ctaScreenshotAlt: string;
    pauseAnimation: string;
    playAnimation: string;
  };
  nav: { howItWorks: string; features: string; blog: string; purchase: string; download: string };
  hero: {
    badge: string;
    headlines: string[];
    subheadline: string;
    tagline?: string;
    /** Primary action: the quiz on quiz.nutreeai.com that builds a personalized plan. */
    primaryCta: string;
    /** One line under the button saying what the quiz does. */
    primaryCtaHint: string;
    /** Introduces the store badges as the quieter, direct-install route. */
    orDownload: string;
    trustBadges: { personalizedPlan: string; languages: string };
  };
  socialProof: {
    appStore: string;
    playStore: string;
    essential: string;
    ratingLabel: string;
    ratingDetail: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Array<{ title: string; description: string }>;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    swipeHint: string;
    items: Array<{ id: string; title: string; description: string }>;
  };
  /** Calorie counter vs. Nutree, row by row. Every Nutree cell states a documented product rule. */
  comparison: {
    eyebrow: string;
    title: string;
    subtitle: string;
    columns: { counter: string; nutree: string };
    rows: Array<{ label: string; counter: string; nutree: string }>;
    /** Short lead-in plus the link text that points to the FAQ, where the rules are spelled out. */
    footnote: string;
    footnoteLink: string;
  };
  testimonials: {
    title: string;
    disclaimer: string;
    items: Array<{
      id: string;
      quote: string;
      author: string;
      role: string;
      achievement?: string;
    }>;
  };
  finalCta: {
    badge: string;
    headline: string;
    subtext: string;
    primaryCta: string;
    orDownload: string;
    trustMessage: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    getInTouch: string;
    contactPrompt: string;
    contactSupport: string;
    copyright: string;
    privacyPolicy: string;
    termsOfService: string;
    research: string;
    faq: string;
    why: string;
    blog: string;
    contact: string;
    companyInfo: string;
    companyName: string;
    taxId: string;
    taxIssuedDate: string;
    taxIssuedPlace: string;
    address: string;
    email: string;
    bctBadgeAlt: string;
    cookieChoices: string;
    deleteAccount: string;
  };
  cookies: {
    title: string;
    body: string;
    privacy: string;
    reject: string;
    accept: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    responseNote: string;
    backHome: string;
    languageLabel: string;
    email: { name: string; description: string; action: string };
    messenger: { name: string; description: string; action: string };
    tiktok: { name: string; description: string; action: string };
  };
  faq: {
    pageTitle: string;
    pageDescription: string;
    sections: FaqSection[];
  };
  whyNutree: {
    badge: string;
    heroTitle: string;
    heroSubtitle: string;
    problem: {
      titleLead: string;
      titleAccent: string;
      p1: string;
      p2Before: string;
      p2Emphasis: string;
      p3: string;
    };
    compound: {
      titleLead: string;
      titleAccent: string;
      p1: string;
      p2Before: string;
      p2Emphasis: string;
      stats: Array<{ stat: string; label: string }>;
    };
    friction: {
      titleLead: string;
      titleAccent: string;
      intro: string;
      stepLabel: string;
      steps: string[];
      outro: string;
    };
    truth: {
      titleLead: string;
      titleAccent: string;
      p1: string;
      p2Before: string;
      p2Emphasis: string;
      p2After: string;
    };
    solution: {
      badge: string;
      titleLead: string;
      titleAccent: string;
      intro: string;
      features: Array<{ title: string; desc: string; icon: string }>;
    };
    day: {
      titleLead: string;
      titleAccent: string;
      steps: Array<{ time: string; text: string }>;
      outro: string;
    };
    journey: {
      badge: string;
      titleLead: string;
      titleAccent: string;
      intro: string;
      weekLabel: string;
      weeks: Array<{ title: string; desc: string }>;
      outro: string;
    };
    cta: {
      title: string;
      subtext: string;
      fineprint: string;
    };
  };
}

export const translations: Record<Locale, TranslationStrings> = {
  en: {
    common: {
      backHome: 'Back to Home',
      home: 'Home',
      appStoreDownloadLabel: 'Download Nutree on the App Store',
      googlePlayDownloadLabel: 'Get Nutree on Google Play',
      startupPartners: 'Startup partners',
      partnerWebsiteLabel: (name) => `${name} partner website`,
      goToFeature: (index) => `Go to feature ${index}`,
      dashboardScreenshotAlt: 'Nutree daily dashboard screenshot',
      featureScreenshotAlt: (title) => `${title} screenshot`,
      ctaScreenshotAlt: 'Nutree app onboarding screenshot',
      pauseAnimation: 'Pause animation',
      playAnimation: 'Play animation',
    },
    nav: {
      howItWorks: 'How it works',
      features: 'Features',
      blog: 'Blog',
      purchase: 'Purchase',
      download: 'Download',
    },
    hero: {
      badge: 'AI calorie counter & nutrition assistant',
      headlines: ['IDEAS.', 'TRACK.', 'THRIVE.'],
      subheadline:
        'Not another calorie counter. Nutree adapts your daily targets, plans your meals, and tracks every macro — automatically.',
      primaryCta: 'Build my plan',
      primaryCtaHint: 'Answer a few questions and get a plan built around your body and goal.',
      orDownload: 'or get the app',
      trustBadges: {
        personalizedPlan: 'Personalized Premium plans',
        languages: '7 Languages',
      },
    },
    socialProof: {
      appStore: 'App Store',
      playStore: 'Google Play',
      essential: 'Essential Health & Fitness Apps',
      ratingLabel: 'AI calorie counter app',
      ratingDetail: 'App Store & Google Play rating',
    },
    howItWorks: {
      eyebrow: 'Three steps a day',
      title: 'How {Nutree} works',
      subtitle: 'You log what you eat. Nutree does the math and adapts your targets, so all that is left is to eat and train.',
      steps: [
        {
          title: 'Log',
          description: 'Snap a photo, scan a barcode, or describe your meal in plain text',
        },
        {
          title: 'Adapt',
          description: 'AI breaks down macros and rebalances your weekly budget automatically',
        },
        {
          title: 'Achieve',
          description: 'Cut, bulk, or recomp — hit your goals with adaptive daily targets',
        },
      ],
    },
    features: {
      eyebrow: 'Everything in one app',
      title: 'What does {Nutree} include?',
      subtitle: 'From your first TDEE calculation to tonight’s dinner suggestion.',
      swipeHint: 'Swipe to browse features',
      items: [
        {
          id: 'tdee',
          title: 'TDEE Science to Build',
          description:
            'We calculate your Total Daily Energy Expenditure using science-backed formulas, then set a precise calorie target to help you build lean muscle and lose fat at the same time — the recomp sweet spot.',
        },
        {
          id: 'ai-scanning',
          title: 'Effortless Food Logging',
          description:
            'Snap a photo, scan a barcode, or type what you ate. AI does the rest.',
        },
        {
          id: 'meal-suggestions',
          title: 'Daily Meal Guidance',
          description:
            'Personalized meals with exact portions and step-by-step recipes tailored to your goals.',
        },
        {
          id: 'dashboard',
          title: 'Adaptive Daily Targets',
          description:
            "Nutree uses a weekly calorie budget. Leftover or extra calories are shared across remaining days — tomorrow does not reset to your original daily plan.",
        },
        {
          id: 'edit',
          title: 'Science-Based Goals',
          description:
            'Cut, bulk, or recomp — weight-based macros (g/kg) with TDEE personalized to your body.',
        },
        {
          id: 'languages',
          title: '7 Languages',
          description:
            'Use Nutree in English, Vietnamese, Spanish, French, German, Japanese, or Simplified Chinese — with dark/light themes and metric/imperial support.',
        },
      ],
    },
    comparison: {
      eyebrow: 'Not another calorie counter',
      title: 'A calorie counter vs. {Nutree}',
      subtitle:
        'Counting is the easy part. Nutree is built for what happens after a skipped lunch, a big dinner, or a long week.',
      columns: { counter: 'Calorie counter', nutree: 'Nutree' },
      rows: [
        {
          label: 'Daily targets',
          counter: 'The same number every day.',
          nutree: 'A weekly budget that rebalances the days you have left.',
        },
        {
          label: 'Logging a meal',
          counter: 'Weigh it, search it, pick a serving size.',
          nutree: 'A photo, a barcode, or one sentence. AI breaks down every ingredient.',
        },
        {
          label: 'What to eat next',
          counter: 'You figure it out.',
          nutree: 'Suggestions with exact portions and recipes that fit what is left today.',
        },
        {
          label: 'After a big day',
          counter: 'Start over tomorrow.',
          nutree: 'Extra calories spread across the week. Protein stays fixed; carbs and fat move.',
        },
      ],
      footnote: 'Want the exact rules behind the weekly budget and its daily swing caps?',
      footnoteLink: 'Read the FAQ',
    },
    testimonials: {
      title: 'Why choose {Nutree}?',
      disclaimer:
        'Results vary from person to person. Weight changes in these notes are individual reports. Nutree’s calorie and macro figures are AI estimates, not medical advice. This note does not verify the results above.',
      items: [
        {
          id: '1',
          quote:
            'Nutree completely changed how I track my food. The AI is incredibly accurate and saves me so much time every day. I finally hit my protein goals consistently!',
          author: 'Sarah M.',
          role: 'Fitness Enthusiast',
          achievement: 'Lost 15 lbs in 3 months',
        },
        {
          id: '2',
          quote:
            'As a busy professional, I never had time to manually log meals. Now I just snap a photo and I am done. The meal planning feature is a game changer for my weekly prep.',
          author: 'David K.',
          role: 'Software Engineer',
          achievement: 'Gained 10 lbs muscle',
        },
        {
          id: '3',
          quote:
            'I have tried every nutrition app out there. Nutree is by far the most accurate and easiest to use.',
          author: 'Linh T.',
          role: 'Working Mom',
          achievement: 'Easiest app to use',
        },
        {
          id: '4',
          quote:
            'The AI meal suggestions are spot on. It learned my preferences quickly and now suggests meals I actually want to eat. Down 20 lbs and counting!',
          author: 'Marcus J.',
          role: 'Personal Trainer',
          achievement: 'Recommends to clients',
        },
      ],
    },
    finalCta: {
      badge: 'Start Your Transformation',
      headline: 'Life gets busy. Nutree keeps your nutrition targets on track.',
      subtext:
        'Answer a few questions, get your plan, and let Nutree adapt it to real life — so you never have to start over.',
      primaryCta: 'Build my plan',
      orDownload: 'or get the app',
      trustMessage: 'Built around your goals',
    },
    footer: {
      description:
        'Not another calorie counter. Nutree is an AI Nutrition Assistant that adapts your daily targets, plans meals, and tracks every macro automatically.',
      quickLinks: 'Quick Links',
      getInTouch: 'Get in Touch',
      contactPrompt:
        "Have questions or feedback? We'd love to hear from you.",
      contactSupport: 'Contact Support',
      copyright: 'Nutree. All rights reserved.',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      research: 'Science & Sources',
      faq: 'FAQ',
      why: 'Why Nutree',
      blog: 'Nutrition Blog',
      contact: 'Contact Us',
      companyInfo: 'Company contact',
      companyName: 'Company name',
      taxId: 'Tax ID (MST)',
      taxIssuedDate: 'Issue date',
      taxIssuedPlace: 'Issuing authority',
      address: 'Registered address',
      email: 'Email',
      bctBadgeAlt:
        'Notified to the Vietnam Ministry of Industry and Trade — view our listing on online.gov.vn',
      cookieChoices: 'Cookie choices',
      deleteAccount: 'Delete account',
    },
    cookies: {
      title: 'Cookies',
      body: 'We use cookies from TikTok, PostHog and Google to measure visits and improve our ads. They stay off unless you allow them.',
      privacy: 'Privacy Policy',
      reject: 'Reject',
      accept: 'Allow cookies',
    },
    contact: {
      eyebrow: 'Talk to a real person',
      title: 'How can we help?',
      description: 'Questions, feedback, or something not working as expected? Choose the channel that suits you best and reach the Nutree team directly.',
      responseNote: 'Email and Messenger are best for support requests. We usually reply as soon as we can.',
      backHome: 'Back to home',
      languageLabel: 'Switch language',
      email: {
        name: 'Email',
        description: 'Best for account questions, detailed feedback, and technical support.',
        action: 'Send an email',
      },
      messenger: {
        name: 'Messenger',
        description: 'Send us a quick message and chat with the Nutree team on Facebook.',
        action: 'Open Messenger',
      },
      tiktok: {
        name: 'TikTok',
        description: 'Follow Nutree for nutrition tips, product updates, and short tutorials.',
        action: 'Visit TikTok',
      },
    },
    faq: {
      pageTitle: 'Frequently Asked Questions',
      pageDescription:
        'Find answers to common questions about Nutree: meal logging, subscriptions, account deletion, languages, and how to reach support.',
      sections: [
        {
          title: 'Getting Started',
          items: [
            {
              question: 'What is Nutree AI?',
              answer: 'Nutree is an AI nutrition assistant that tracks your macros, plans meals, and adapts your daily targets automatically. It is not just a calorie counter — it understands your goals and adjusts your weekly budget so you stay on track through real life.',
            },
            {
              question: 'How do I create an account?',
              answer: 'Download the Nutree app, then sign in with your Google or Apple account. No email or password required.',
            },
            {
              question: 'What languages does Nutree support?',
              answer: 'The Nutree app supports seven languages: English, Vietnamese, Spanish, French, German, Japanese, and Simplified Chinese. The main pages of nutreeai.com are available in the same seven languages; the blog is in English, Vietnamese and Japanese.',
            },
          ],
        },
        {
          title: 'Meal Tracking',
          items: [
            {
              question: 'How do I log a meal?',
              answer: 'You can log a meal by taking a photo, scanning a barcode, or describing your meal in plain text. The AI decomposes ingredients and calculates macros automatically.',
            },
            {
              question: 'How accurate is the AI meal scan?',
              answer: 'The AI analyzes each ingredient separately for high accuracy. You can always review and edit the results after scanning.',
            },
            {
              question: 'Can I edit a meal after scanning?',
              answer: 'Yes. Tap any logged meal to edit ingredients, adjust portions, or add missing items.',
            },
            {
              question: "What if the AI doesn't recognize my food?",
              answer: 'Use manual text entry to describe your meal. The AI handles most food descriptions in the app’s seven languages.',
            },
            {
              question: 'How many meals can I scan?',
              answer: 'Your personalized plan includes unlimited AI scans, meal suggestions, and full features.',
            },
          ],
        },
        {
          title: 'Nutrition & Goals',
          items: [
            {
              question: 'How are my daily targets calculated?',
              answer: 'Daily targets are based on your body metrics, activity level, and goal using TDEE (Total Daily Energy Expenditure) with evidence-based formulas.',
            },
            {
              question: 'What is the weekly budget feature?',
              answer: 'You have a weekly calorie budget, not seven identical days. Eating less earlier can raise later daily targets; eating more can lower them. Tomorrow does not reset to your original daily plan. Protein stays fixed; carbs and fat can move. This is a Nutree product rule, informed by weekly energy-balance context, not a clinical carb-cycling protocol.',
            },
            {
              question: 'Can I adjust my nutrition goals?',
              answer: 'Yes. Update your goal (cut, bulk, or recomposition) and body metrics anytime in Settings → My Plan.',
            },
            {
              question: 'How does Nutree adjust when my day changes?',
              answer: 'Automatically. Unused or extra calories are split across the days still left this week, with daily swing caps. The original daily plan is the baseline, not a next-day reset.',
            },
          ],
        },
        {
          title: 'Meal Suggestions',
          items: [
            {
              question: 'How do AI meal suggestions work?',
              answer: 'Suggestions are generated based on your remaining daily macros, cooking time preference, and available ingredients. Each suggestion includes portions and step-by-step recipes.',
            },
            {
              question: 'Can I get suggestions in my language?',
              answer: 'Yes. Meal names, descriptions, and recipes are generated in your selected app language.',
            },
            {
              question: 'Can I filter by cooking time or ingredients?',
              answer: 'Yes. Set your available cooking time and list ingredients you have on hand before generating suggestions.',
            },
          ],
        },
        {
          title: 'Subscription & Pricing',
          items: [
            {
              question: 'Does Nutree have a free plan?',
              answer: 'Nutree is available through personalized Premium plans. Your price and billing terms are shown before you subscribe.',
            },
            {
              question: 'What is included in a personalized plan?',
              answer: 'Your plan includes unlimited AI scans, meal suggestions, and the full Nutree experience tailored to your goals.',
            },
            {
              question: 'How do I cancel my subscription?',
              answer: 'iOS: Settings → Apple ID → Subscriptions → Nutree → Cancel. Deleting the app does not cancel billing. Android: Google Play → Profile → Payments & subscriptions → Subscriptions → Nutree → Cancel. Paddle web checkout: use the “Manage subscription” link in the Paddle transaction email or visit paddle.net. VietQR is a one-time transfer and has no renewal to cancel.',
            },
            {
              question: 'When will I be charged for Premium?',
              answer: 'Only after you confirm the purchase on the channel you are using. Apple, Google Play, Paddle, and the VietQR checkout each show the amount before you confirm. This page does not publish that price. VietQR is a one-time transfer and does not renew automatically.',
            },
            {
              question: 'How do I request a refund?',
              answer: 'Apple reviews App Store refund requests at reportaproblem.apple.com. Within 48 hours of a Google Play charge, request a refund in Google Play, and Google decides. After 48 hours, contact Nutree, and we review each request. Cancelling a Google Play subscription stops renewals but does not refund a charge already made. For Paddle web checkout, Nutree does not publish its own refund promise. Paddle is the merchant of record, and the buyer terms are at https://www.paddle.com/legal/buyer-terms. That reference does not waive a consumer right the law does not allow to be waived. VietQR does not renew automatically, and this answer does not add a Nutree refund promise for it. Help: https://m.me/1019820571221637 or support@nutreeai.com. Published steps: nutreeai.com/cancellation.',
            },
            {
              question: 'How do I restore my purchase on a new device?',
              answer: 'An Apple or Google Play subscription can be restored in the Nutree app by signing in with the same store account. This answer does not say that a Paddle web checkout or a VietQR transfer restores automatically. If access is missing, contact https://m.me/1019820571221637 or support@nutreeai.com.',
            },
          ],
        },
        {
          title: 'Privacy & Data',
          items: [
            {
              question: 'Is my food data private?',
              answer: 'Yes. Your data is stored securely on our cloud servers and never shared with third parties.',
            },
            {
              question: 'Do you store my meal photos?',
              answer:
                'Meal photos are stored for your meal history and re-analysis. What this website does and does not do when an account is deleted is explained at nutreeai.com/delete-account.',
            },
            {
              question: 'How do I delete my account?',
              answer:
                'In the Nutree app, open Settings → Account Management → Delete Account. Deleting the account does not cancel an App Store, Google Play, or other store subscription. This website does not delete the account for you and does not give an erasure date. Steps: nutreeai.com/delete-account.',
            },
          ],
        },
        {
          title: 'Troubleshooting',
          items: [
            {
              question: "The meal scan isn't working — what should I do?",
              answer: 'Ensure good lighting, hold your phone steady, and keep the full plate in frame. If it still fails, try manual text entry.',
            },
            {
              question: 'My daily targets seem wrong.',
              answer: 'Check your body metrics and goal in Settings → My Plan. Targets update automatically when you make changes.',
            },
            {
              question: 'How do I contact support?',
              answer: 'Email us at support@nutreeai.com, message us on Facebook Messenger, or follow us on TikTok @nutree.ai.',
            },
          ],
        },
      ],
    },
    whyNutree: {
      badge: 'Escape Skinny Fat',
      heroTitle: 'Why Nutree fits busy people who want to leave skinny fat',
      heroSubtitle:
        "You don't lack discipline. You lack a system built for body recomposition — where fat goes down AND muscle goes up at the same time.",
      problem: {
        titleLead: "Skinny fat isn't your fault.",
        titleAccent: "It's a bandwidth problem.",
        p1: 'You make roughly 35,000 decisions every single day. What to wear, which emails to answer first, what to prioritize at work, how to handle traffic, what to say in that meeting. Each one chips away at your mental energy.',
        p2Before: 'By the time evening hits, your brain is running on empty. The last thing it wants is another decision — especially one as complex as ',
        p2Emphasis: '"what should I eat tonight to stay in a slight deficit, hit my protein target, AND still progress at the gym tomorrow?"',
        p3: "So you grab whatever's easy. You skip the gym. The scale stays the same but you still look soft in a t-shirt. That's the skinny fat trap.",
      },
      compound: {
        titleLead: "One skipped lift doesn't matter.",
        titleAccent: 'The pattern does.',
        p1: 'One missed workout, one snacky week — not the end of the world. But months of "whatever\'s easy" is exactly how skinny fat gets locked in. The scale barely moves. Your body stays soft. Your reflection stays the same.',
        p2Before: 'You ',
        p2Emphasis: "know what you should eat and how you should train. You just don't have the mental space to run both systems, every single day.",
        stats: [
          { stat: '35,000', label: 'decisions per day' },
          { stat: '70%', label: 'of recomp attempts stall in the first 3 months' },
        ],
      },
      friction: {
        titleLead: 'Calorie counters',
        titleAccent: "don't solve skinny fat.",
        intro:
          "Most nutrition apps just count calories. But skinny fat isn't a calorie problem — it's a composition problem. You need enough protein to build muscle, a slight deficit to lose fat, and consistent training to actually see change. That's three systems running at once — and traditional apps add friction instead of removing it.",
        stepLabel: 'Step',
        steps: [
          'Weigh 150g of chicken breast',
          'Scan the barcode on your rice',
          'Search "olive oil 1 tablespoon"',
          'Manually adjust if you ate more',
          'Repeat 3-5 times per day',
        ],
        outro:
          "No wonder most people quit within two weeks. The app that was supposed to help you escape skinny fat ends up feeling like a second job.",
      },
      truth: {
        titleLead: 'Escaping skinny fat has a formula.',
        titleAccent: 'Running it daily is the hard part.',
        p1: "Slight calorie deficit + enough protein + consistent resistance training. That's recomp. Every coach, every study, every nutritionist agrees on this. The science isn't the problem.",
        p2Before: 'The problem is ',
        p2Emphasis: 'running all three at once, every single day',
        p2After:
          ' without burning out. You need a system that handles the math, planning, and adjustments — so the only thing left for you to do is eat and lift.',
      },
      solution: {
        badge: 'The Nutree difference',
        titleLead: 'One photo. Zero decisions.',
        titleAccent: 'Recomposition on autopilot.',
        intro:
          'Nutree is an AI nutrition assistant that does the thinking for you. Snap a photo of your meal and it handles everything — identifies every ingredient, calculates protein and deficit, and adjusts your daily targets automatically so recomp actually happens.',
        features: [
          {
            icon: '📸',
            title: 'Snap your meal',
            desc: 'Take one photo. AI decomposes every ingredient and calculates calories, protein, carbs, and fats in seconds.',
          },
          {
            icon: '🎯',
            title: 'Targets adapt in real time',
            desc: 'Ate lighter at lunch? Your dinner protein target scales up. Nutree keeps you in recomp range without manual math.',
          },
          {
            icon: '⚖️',
            title: 'Weekly balance adjusts itself',
            desc: 'A day runs higher or lower than planned? Nutree shares leftover or extra calories across remaining days so the weekly budget still adds up. Tomorrow does not snap back to your original daily number.',
          },
          {
            icon: '🍽️',
            title: 'Know exactly what to eat',
            desc: 'Personalized meal suggestions with exact portions — protein-prioritized, deficit-aware, built for recomp. Decision eliminated.',
          },
        ],
      },
      day: {
        titleLead: 'What your day looks like',
        titleAccent: 'with Nutree.',
        steps: [
          {
            time: 'Morning',
            text: 'Open Nutree. See exactly what to eat for breakfast — enough protein, the right start to your deficit. No Googling, no guessing.',
          },
          {
            time: 'Lunch',
            text: 'Snap a photo of your plate. Logged in 3 seconds. Protein count and remaining macros update instantly.',
          },
          {
            time: 'Afternoon',
            text: 'Craving a snack? Check your remaining protein gap. Nutree suggests options that fit the budget and push recomp forward.',
          },
          {
            time: 'Dinner',
            text: 'Targets already adjusted from earlier. Meal suggestions are ready. You eat, you enjoy, you stay on recomp.',
          },
        ],
        outro:
          'Zero decisions about food. Your brain stays free for what actually matters — including showing up at the gym. And body composition shifts not because you tried harder, but because the system made it effortless.',
      },
      journey: {
        badge: 'Your 3-Month Path',
        titleLead: 'Here is what the next 3 months',
        titleAccent: 'escaping skinny fat look like.',
        intro:
          'Escaping skinny fat is not a sprint. It is recomposition — slow, compounding, relentless. Here is what changes, month by month, once the mental load is gone.',
        weekLabel: 'Month',
        weeks: [
          {
            title: 'Foundation',
            desc: 'Set up your profile in 90 seconds. Logging becomes a 3-second habit. You hit your protein target daily, stay in a slight deficit, and start training with structure. The scale barely moves — but composition is already shifting under the surface.',
          },
          {
            title: 'Visible change',
            desc: 'Clothes fit different, especially shoulders and arms. Your face looks sharper. You see your first real muscle definition. Body fat is down, lean mass is up. The scale might be exactly where it started — that is exactly how recomp works.',
          },
          {
            title: 'No longer skinny fat',
            desc: 'Muscle shape is obvious in a t-shirt. Body fat sits in the lean range. You look strong, not soft. The mental load is gone, the habits are locked, and you finally understand your body.',
          },
        ],
        outro:
          'Three months from now you will have either spent the time or not. Nutree makes sure the time actually builds the body you want — not just a smaller version of the old one.',
      },
      cta: {
        title: 'Escape skinny fat without losing your mind.',
        subtext:
          'Build a personalized nutrition plan and get smarter guidance for every meal.',
        fineprint: 'Free to download on iOS and Android. Prices are shown in the app before you subscribe.',
      },
    },
  },
  vi: {
    common: {
      backHome: 'Về trang chủ',
      home: 'Trang chủ',
      appStoreDownloadLabel: 'Tải Nutree trên App Store',
      googlePlayDownloadLabel: 'Tải Nutree trên Google Play',
      startupPartners: 'Đối tác startup',
      partnerWebsiteLabel: (name) => `Trang đối tác ${name}`,
      goToFeature: (index) => `Đi đến tính năng ${index}`,
      dashboardScreenshotAlt: 'Ảnh màn hình dashboard hằng ngày của Nutree',
      featureScreenshotAlt: (title) => `Ảnh màn hình ${title}`,
      ctaScreenshotAlt: 'Ảnh màn hình onboarding app Nutree',
      pauseAnimation: 'Tạm dừng chuyển động',
      playAnimation: 'Phát chuyển động',
    },
    nav: {
      howItWorks: 'Cách dùng',
      features: 'Tính năng',
      blog: 'Blog',
      purchase: 'Mua gói',
      download: 'Tải app',
    },
    hero: {
      badge: 'App đếm calo & trợ lý dinh dưỡng AI',
      headlines: ['GỢI Ý.', 'THEO DÕI.', 'ĐẠT GOAL.'],
      subheadline:
        'Không phải app đếm calo bình thường. Nutree tự điều chỉnh mục tiêu mỗi ngày, gợi ý bữa ăn và track macro giúp bạn — tự động hoàn toàn.',
      tagline: 'Tăng Cơ Giảm Mỡ',
      primaryCta: 'Tạo kế hoạch cho tôi',
      primaryCtaHint: 'Trả lời vài câu hỏi để nhận kế hoạch dinh dưỡng theo cơ thể và mục tiêu của bạn.',
      orDownload: 'hoặc tải app',
      trustBadges: {
        personalizedPlan: 'Gói Premium cá nhân hóa',
        languages: '7 ngôn ngữ',
      },
    },
    socialProof: {
      appStore: 'App Store',
      playStore: 'CH Play',
      essential: 'Essential Health & Fitness Apps',
      ratingLabel: 'App đếm calo bằng AI',
      ratingDetail: 'Điểm trên App Store & CH Play',
    },
    howItWorks: {
      eyebrow: 'Ba bước mỗi ngày',
      title: '{Nutree} dùng thế nào',
      subtitle: 'Bạn ghi lại bữa ăn. Nutree tính toán và điều chỉnh mục tiêu, việc còn lại chỉ là ăn và tập.',
      steps: [
        {
          title: 'Chụp',
          description: 'Chụp ảnh, scan mã vạch, hoặc gõ tên món — tuỳ bạn',
        },
        {
          title: 'Tự động',
          description: 'AI tính macro, cân bằng lại ngân sách tuần cho bạn luôn',
        },
        {
          title: 'Đạt goal',
          description: 'Giảm mỡ, tăng cơ hay recomp — cứ ăn, Nutree lo',
        },
      ],
    },
    features: {
      eyebrow: 'Tất cả trong một app',
      title: '{Nutree} có gì?',
      subtitle: 'Từ lần tính TDEE đầu tiên đến gợi ý bữa tối nay.',
      swipeHint: 'Vuốt để xem thêm',
      items: [
        {
          id: 'tdee',
          title: 'Khoa học TDEE để tăng cơ',
          description:
            'Nutree tính TDEE của bạn bằng công thức khoa học, rồi đặt mục tiêu calo chính xác để vừa tăng cơ vừa giảm mỡ — đúng recomp.',
        },
        {
          id: 'ai-scanning',
          title: 'Ghi bữa ăn siêu nhanh',
          description:
            'Chụp ảnh, scan mã vạch hoặc gõ tên món. AI lo phần còn lại.',
        },
        {
          id: 'meal-suggestions',
          title: 'Gợi ý bữa ăn mỗi ngày',
          description:
            'Món ăn phù hợp mục tiêu, khẩu phần cụ thể và hướng dẫn nấu từng bước.',
        },
        {
          id: 'dashboard',
          title: 'Mục tiêu tự điều chỉnh',
          description:
            'Nutree dùng ngân sách calo theo tuần. Calo dư hoặc thiếu được chia cho các ngày còn lại — ngày mai không reset về kế hoạch gốc.',
        },
        {
          id: 'edit',
          title: 'Mục tiêu theo khoa học',
          description:
            'Cut, bulk hay recomp — macro theo cân nặng (g/kg), TDEE riêng cho cơ thể bạn.',
        },
        {
          id: 'languages',
          title: '7 ngôn ngữ',
          description:
            'Dùng Nutree bằng tiếng Anh, Việt, Tây Ban Nha, Pháp, Đức, Nhật hoặc Trung giản thể — kèm giao diện tối/sáng và đơn vị tùy chọn.',
        },
      ],
    },
    comparison: {
      eyebrow: 'Không chỉ đếm calo',
      title: 'App đếm calo vs. {Nutree}',
      subtitle:
        'Đếm calo là phần dễ. Nutree được xây cho những gì xảy ra sau một bữa trưa bỏ lỡ, một bữa tối thịnh soạn hay một tuần dài.',
      columns: { counter: 'App đếm calo', nutree: 'Nutree' },
      rows: [
        {
          label: 'Mục tiêu mỗi ngày',
          counter: 'Một con số giống nhau mỗi ngày.',
          nutree: 'Ngân sách theo tuần, tự cân bằng lại cho các ngày còn lại.',
        },
        {
          label: 'Ghi bữa ăn',
          counter: 'Cân, tìm kiếm, chọn khẩu phần.',
          nutree: 'Một tấm ảnh, một mã vạch hoặc một câu mô tả. AI phân tích từng nguyên liệu.',
        },
        {
          label: 'Ăn gì tiếp theo',
          counter: 'Bạn tự nghĩ.',
          nutree: 'Gợi ý kèm khẩu phần chính xác và công thức, vừa với phần còn lại trong ngày.',
        },
        {
          label: 'Sau một ngày ăn nhiều',
          counter: 'Ngày mai làm lại từ đầu.',
          nutree: 'Calo dư được chia cho cả tuần. Protein giữ nguyên; carb và fat điều chỉnh.',
        },
      ],
      footnote: 'Muốn biết chính xác quy tắc của ngân sách tuần và giới hạn biên độ mỗi ngày?',
      footnoteLink: 'Đọc FAQ',
    },
    testimonials: {
      title: 'Sao mọi người chọn {Nutree}?',
      disclaimer:
        'Kết quả khác nhau tùy từng người. Mức thay đổi cân nặng trong các lời kể là của từng người. Con số calo và macro của Nutree là ước tính từ AI, không phải tư vấn y khoa. Ghi chú này không chứng minh các kết quả phía trên.',
      items: [
        {
          id: '1',
          quote:
            'Nutree thay đổi hoàn toàn cách mình track đồ ăn. AI chính xác cực kỳ, tiết kiệm bao nhiêu thời gian. Giờ mình hit protein target đều đều!',
          author: 'Sarah M.',
          role: 'Gymer',
          achievement: 'Giảm 7kg trong 3 tháng',
        },
        {
          id: '2',
          quote:
            'Bận rộn nên trước giờ lười ghi bữa ăn lắm. Giờ chỉ cần chụp ảnh là xong. Tính năng gợi ý món ăn cứu mình mỗi tuần meal prep.',
          author: 'David K.',
          role: 'Dân IT',
          achievement: 'Tăng 5kg cơ',
        },
        {
          id: '3',
          quote:
            'Thử đủ app dinh dưỡng rồi. Nutree chính xác nhất mà dùng lại dễ nhất.',
          author: 'Linh T.',
          role: 'Mẹ bỉm sữa',
          achievement: 'Dễ dùng nhất',
        },
        {
          id: '4',
          quote:
            'Gợi ý bữa ăn chuẩn xỉu. Nó học sở thích mình nhanh lắm, toàn gợi ý mấy món mình thích ăn thiệt. Giảm 9kg rồi nè!',
          author: 'Marcus J.',
          role: 'PT cá nhân',
          achievement: 'Recommend cho học viên',
        },
      ],
    },
    finalCta: {
      badge: 'Bắt đầu ngay',
      headline: 'Ngày bận rộn vẫn theo đúng plan. Nutree lo phần mục tiêu.',
      subtext:
        'Trả lời vài câu hỏi, nhận kế hoạch của bạn, rồi để Nutree điều chỉnh theo nhịp sống thật — không cần bắt đầu lại từ đầu.',
      primaryCta: 'Tạo kế hoạch cho tôi',
      orDownload: 'hoặc tải app',
      trustMessage: 'Thiết kế theo mục tiêu của bạn',
    },
    footer: {
      description:
        'Không phải app đếm calo bình thường. Nutree là trợ lý dinh dưỡng AI tự điều chỉnh mục tiêu hằng ngày, gợi ý bữa ăn và track macro cho bạn.',
      quickLinks: 'Liên kết',
      getInTouch: 'Liên hệ',
      contactPrompt:
        'Có thắc mắc hay góp ý gì không? Inbox mình nhé!',
      contactSupport: 'Liên hệ hỗ trợ',
      copyright: 'Nutree. Bảo lưu mọi quyền.',
      privacyPolicy: 'Chính sách bảo mật',
      termsOfService: 'Điều khoản sử dụng',
      research: 'Khoa học & nguồn',
      faq: 'Câu hỏi thường gặp',
      why: 'Vì sao chọn Nutree',
      blog: 'Blog dinh dưỡng',
      contact: 'Liên hệ',
      companyInfo: 'Thông tin liên hệ',
      companyName: 'Tên công ty',
      taxId: 'Mã số thuế',
      taxIssuedDate: 'Ngày cấp',
      taxIssuedPlace: 'Nơi cấp',
      address: 'Địa chỉ',
      email: 'Email',
      bctBadgeAlt: 'Đã thông báo Bộ Công Thương — xem hồ sơ trên online.gov.vn',
      cookieChoices: 'Lựa chọn cookie',
      deleteAccount: 'Xóa tài khoản',
    },
    cookies: {
      title: 'Cookie',
      body: 'Nutree dùng cookie của TikTok, PostHog và Google để đo lượt truy cập và cải thiện quảng cáo. Cookie chỉ bật khi bạn cho phép.',
      privacy: 'Chính sách bảo mật',
      reject: 'Từ chối',
      accept: 'Cho phép cookie',
    },
    contact: {
      eyebrow: 'Trò chuyện trực tiếp với Nutree',
      title: 'Nutree có thể giúp gì cho bạn?',
      description: 'Bạn có câu hỏi, góp ý hoặc gặp vấn đề khi sử dụng? Chọn kênh phù hợp nhất để liên hệ trực tiếp với đội ngũ Nutree.',
      responseNote: 'Email và Messenger là hai kênh phù hợp nhất để được hỗ trợ. Nutree sẽ phản hồi sớm nhất có thể.',
      backHome: 'Về trang chủ',
      languageLabel: 'Đổi ngôn ngữ',
      email: {
        name: 'Email',
        description: 'Phù hợp với câu hỏi về tài khoản, góp ý chi tiết và hỗ trợ kỹ thuật.',
        action: 'Gửi email',
      },
      messenger: {
        name: 'Messenger',
        description: 'Nhắn tin nhanh và trò chuyện với đội ngũ Nutree qua Facebook.',
        action: 'Mở Messenger',
      },
      tiktok: {
        name: 'TikTok',
        description: 'Theo dõi Nutree để xem mẹo dinh dưỡng, cập nhật sản phẩm và hướng dẫn ngắn.',
        action: 'Xem TikTok',
      },
    },
    faq: {
      pageTitle: 'Câu hỏi thường gặp',
      pageDescription: 'Giải đáp các câu hỏi phổ biến về Nutree.',
      sections: [
        {
          title: 'Bắt đầu',
          items: [
            {
              question: 'Nutree AI là gì?',
              answer: 'Nutree là trợ lý dinh dưỡng AI giúp theo dõi macro, gợi ý bữa ăn và tự điều chỉnh mục tiêu hằng ngày. Không chỉ đếm calo — Nutree hiểu mục tiêu của bạn và cân bằng lại ngân sách tuần theo nhịp sống thực tế.',
            },
            {
              question: 'Làm sao để tạo tài khoản?',
              answer: 'Tải app Nutree, sau đó đăng nhập bằng tài khoản Google hoặc Apple. Không cần email hay mật khẩu.',
            },
            {
              question: 'Nutree hỗ trợ những ngôn ngữ nào?',
              answer: 'App Nutree hỗ trợ 7 ngôn ngữ: tiếng Anh, Việt, Tây Ban Nha, Pháp, Đức, Nhật và Trung giản thể. Các trang chính của nutreeai.com có đủ 7 ngôn ngữ này; blog có tiếng Anh, tiếng Việt và tiếng Nhật.',
            },
          ],
        },
        {
          title: 'Ghi bữa ăn',
          items: [
            {
              question: 'Làm sao để ghi một bữa ăn?',
              answer: 'Bạn có thể chụp ảnh, scan mã vạch, hoặc mô tả bữa ăn bằng văn bản. AI sẽ tự phân tích thành phần và tính macro.',
            },
            {
              question: 'AI scan bữa ăn có chính xác không?',
              answer: 'AI phân tích từng nguyên liệu riêng biệt để đảm bảo độ chính xác. Bạn có thể xem lại và chỉnh sửa kết quả sau khi scan.',
            },
            {
              question: 'Tôi có thể chỉnh sửa bữa ăn sau khi đã scan không?',
              answer: 'Được. Nhấn vào bữa ăn đã ghi để chỉnh sửa nguyên liệu, khẩu phần, hoặc thêm món còn thiếu.',
            },
            {
              question: 'AI không nhận ra món ăn của tôi thì sao?',
              answer: 'Dùng chức năng nhập văn bản thủ công để mô tả bữa ăn. AI xử lý được hầu hết các mô tả thức ăn trong 7 ngôn ngữ của app.',
            },
            {
              question: 'Tôi có thể scan bao nhiêu bữa?',
              answer: 'Gói cá nhân hóa của bạn bao gồm scan AI không giới hạn, gợi ý bữa ăn và toàn bộ tính năng.',
            },
          ],
        },
        {
          title: 'Dinh dưỡng & Mục tiêu',
          items: [
            {
              question: 'Mục tiêu hằng ngày của tôi được tính như thế nào?',
              answer: 'Mục tiêu được tính dựa trên chỉ số cơ thể, mức độ hoạt động và mục tiêu của bạn thông qua công thức TDEE (Tổng năng lượng tiêu hao mỗi ngày) theo bằng chứng khoa học.',
            },
            {
              question: 'Tính năng ngân sách tuần là gì?',
              answer: 'Bạn có ngân sách calo theo tuần, không phải bảy ngày giống hệt. Ăn ít hơn đầu tuần có thể làm tăng mục tiêu các ngày sau; ăn nhiều hơn có thể làm giảm. Ngày mai không reset về kế hoạch gốc. Protein giữ nguyên; carbs và fat có thể đổi. Đây là quy tắc sản phẩm Nutree, không phải giao thức carb cycling lâm sàng.',
            },
            {
              question: 'Tôi có thể thay đổi mục tiêu dinh dưỡng không?',
              answer: 'Được. Cập nhật mục tiêu (giảm mỡ, tăng cơ hay recomp) và chỉ số cơ thể bất cứ lúc nào trong Cài đặt → Kế hoạch của tôi.',
            },
            {
              question: 'Nutree điều chỉnh khi lịch ăn thay đổi thế nào?',
              answer: 'Tự động. Calo dư hoặc thiếu được chia cho các ngày còn lại trong tuần, có giới hạn biên độ. Kế hoạch gốc là mức nền, không phải reset ngày hôm sau.',
            },
          ],
        },
        {
          title: 'Gợi ý bữa ăn',
          items: [
            {
              question: 'Gợi ý bữa ăn AI hoạt động thế nào?',
              answer: 'Gợi ý được tạo dựa trên macro còn lại trong ngày, thời gian nấu và nguyên liệu bạn có. Mỗi gợi ý bao gồm khẩu phần và hướng dẫn nấu từng bước.',
            },
            {
              question: 'Tôi có thể nhận gợi ý bằng tiếng Việt không?',
              answer: 'Được. Tên món, mô tả và công thức nấu ăn được tạo bằng ngôn ngữ bạn đang dùng trong app.',
            },
            {
              question: 'Có thể lọc theo thời gian nấu hoặc nguyên liệu không?',
              answer: 'Được. Đặt thời gian nấu và liệt kê nguyên liệu bạn có trước khi tạo gợi ý.',
            },
          ],
        },
        {
          title: 'Gói đăng ký & Giá',
          items: [
            {
              question: 'Nutree có gói miễn phí không?',
              answer: 'Nutree cung cấp các gói Premium được cá nhân hóa. Giá và điều khoản thanh toán được hiển thị trước khi bạn đăng ký.',
            },
            {
              question: 'Gói cá nhân hóa bao gồm gì?',
              answer: 'Gói của bạn bao gồm scan AI không giới hạn, gợi ý bữa ăn và trải nghiệm Nutree đầy đủ, được điều chỉnh theo mục tiêu của bạn.',
            },
            {
              question: 'Làm sao để hủy gói đăng ký?',
              answer: 'iOS: Cài đặt → Apple ID → Đăng ký → Nutree → Hủy. Xóa app không hủy thanh toán. Android: Google Play → Ảnh hồ sơ → Thanh toán và gói thuê bao → Gói thuê bao → Nutree → Hủy. Thanh toán web Paddle: dùng liên kết “Manage subscription” trong email giao dịch Paddle hoặc vào paddle.net. VietQR là chuyển khoản một lần và không có lần gia hạn để hủy.',
            },
            {
              question: 'Khi nào tôi bị tính phí Premium?',
              answer: 'Chỉ sau khi bạn xác nhận giao dịch trên kênh đang dùng. Apple, Google Play, Paddle và màn hình VietQR đều hiển thị số tiền trước khi bạn xác nhận. Trang này không niêm yết mức giá đó. VietQR là chuyển khoản một lần và không tự động gia hạn.',
            },
            {
              question: 'Làm sao yêu cầu hoàn tiền?',
              answer: 'Apple xem xét yêu cầu hoàn tiền App Store tại reportaproblem.apple.com. Trong 48 giờ kể từ khi Google Play trừ tiền, gửi yêu cầu hoàn tiền trong Google Play, và Google quyết định. Sau 48 giờ, liên hệ Nutree để chúng tôi xem xét từng yêu cầu. Hủy gói Google Play chỉ dừng gia hạn, không hoàn lại số tiền đã trừ. Với thanh toán web Paddle, Nutree không công bố cam kết hoàn tiền riêng. Paddle là đơn vị bán hàng, và điều khoản người mua nằm ở https://www.paddle.com/legal/buyer-terms. Việc dẫn điều khoản đó không từ bỏ quyền người tiêu dùng mà pháp luật không cho phép từ bỏ. VietQR không tự động gia hạn, và câu trả lời này không thêm cam kết hoàn tiền riêng của Nutree cho VietQR. Hỗ trợ: https://m.me/1019820571221637 hoặc support@nutreeai.com. Các bước đã công bố: nutreeai.com/cancellation.',
            },
            {
              question: 'Làm sao khôi phục gói đăng ký trên thiết bị mới?',
              answer: 'Gói Apple hoặc Google Play có thể được khôi phục trong app Nutree khi bạn đăng nhập cùng tài khoản cửa hàng đã mua. Câu trả lời này không nói rằng thanh toán web Paddle hoặc chuyển khoản VietQR tự khôi phục. Nếu thiếu quyền dùng, liên hệ https://m.me/1019820571221637 hoặc support@nutreeai.com.',
            },
          ],
        },
        {
          title: 'Quyền riêng tư & Dữ liệu',
          items: [
            {
              question: 'Dữ liệu bữa ăn của tôi có được bảo mật không?',
              answer: 'Có. Dữ liệu của bạn được lưu trữ an toàn trên máy chủ đám mây và không bao giờ được chia sẻ với bên thứ ba.',
            },
            {
              question: 'Nutree có lưu ảnh bữa ăn của tôi không?',
              answer:
                'Ảnh bữa ăn được lưu cho lịch sử và phân tích lại. Trang nutreeai.com/delete-account nói rõ website này làm gì và không làm gì khi xóa tài khoản.',
            },
            {
              question: 'Làm sao để xóa tài khoản?',
              answer:
                'Trong app Nutree, mở Cài đặt → Quản lý tài khoản → Xóa tài khoản. Xóa tài khoản không hủy gói đã mua trên App Store, Google Play hoặc cửa hàng khác. Website này không tự xóa tài khoản và không nêu ngày xóa dữ liệu. Các bước: nutreeai.com/delete-account.',
            },
          ],
        },
        {
          title: 'Xử lý sự cố',
          items: [
            {
              question: 'Scan bữa ăn không hoạt động — phải làm gì?',
              answer: 'Đảm bảo đủ ánh sáng, giữ điện thoại thẳng, và chụp toàn bộ đĩa ăn trong khung hình. Nếu vẫn không được, thử nhập văn bản thủ công.',
            },
            {
              question: 'Mục tiêu hằng ngày của tôi có vẻ sai.',
              answer: 'Kiểm tra chỉ số cơ thể và mục tiêu trong Cài đặt → Kế hoạch của tôi. Mục tiêu sẽ tự cập nhật khi bạn thay đổi thông tin.',
            },
            {
              question: 'Làm sao để liên hệ hỗ trợ?',
              answer: 'Gửi email đến support@nutreeai.com, nhắn tin qua Facebook Messenger, hoặc theo dõi chúng tôi trên TikTok @nutree.ai.',
            },
          ],
        },
      ],
    },
    whyNutree: {
      badge: 'Thoát Skinny Fat',
      heroTitle: 'Vì sao Nutree hợp người bận rộn muốn thoát skinny fat',
      heroSubtitle:
        'Bạn không thiếu kỷ luật. Bạn thiếu một hệ thống được xây dựa trên giải pháp body recomposition, nơi mỡ giảm VÀ cơ tăng cùng lúc, mà không vắt kiệt năng lượng tinh thần còn lại của bạn.',
      problem: {
        titleLead: 'Skinny fat không phải lỗi của bạn.',
        titleAccent: 'Là vấn đề về năng lượng tinh thần.',
        p1: 'Mỗi ngày một người trưởng thành ra khoảng 35.000 quyết định. Mặc gì, trả lời email nào trước, việc nào ưu tiên ở công ty, đi đường kẹt xe xử lý sao, trong cuộc họp nói gì. Mỗi cái đều ngốn một chút năng lượng tinh thần.',
        p2Before: 'Tới chiều tối, não cạn sạch năng lượng. Thứ cuối cùng nó muốn là thêm một quyết định nữa, đặc biệt là câu hỏi phức tạp như ',
        p2Emphasis: '"tối nay ăn gì để vừa thâm hụt calo nhẹ, vừa đủ protein, VÀ mai vẫn tập được ở phòng gym?"',
        p3: 'Nên bạn chộp đại cái gì tiện nhất. Bỏ tập. Cân không đổi nhưng mặc áo thun nhìn vẫn mềm. Đó chính là cái bẫy skinny fat.',
      },
      compound: {
        titleLead: 'Một buổi bỏ tập không là vấn đề.',
        titleAccent: 'Thói quen mới là vấn đề.',
        p1: 'Một buổi bỏ tập, một tuần ăn vặt, không phải tận thế. Nhưng nhiều tháng "tiện gì làm nấy" chính là cách skinny fat khóa chặt vào cơ thể bạn. Cân không đổi. Người vẫn mềm. Nhìn gương vẫn y nguyên.',
        p2Before: 'Bạn ',
        p2Emphasis: 'biết mình nên ăn gì và nên tập gì. Chỉ là bạn không có chỗ trong đầu để chạy cả hai hệ thống, mỗi ngày.',
        stats: [
          { stat: '35.000', label: 'quyết định mỗi ngày' },
          { stat: '70%', label: 'nỗ lực recomp chững lại trong 3 tháng đầu' },
        ],
      },
      friction: {
        titleLead: 'App đếm calo',
        titleAccent: 'không chữa được skinny fat.',
        intro:
          'Đa số app dinh dưỡng chỉ đếm calo. Nhưng skinny fat không phải vấn đề calo, mà là vấn đề cấu tạo cơ thể. Bạn cần đủ protein để tăng cơ, thâm hụt calo nhẹ để giảm mỡ, và tập đều để thấy kết quả. Đó là 3 hệ thống cùng lúc, và app truyền thống không được tạo ra để giải quyết vấn đề này.',
        stepLabel: 'Cách truyền thống',
        steps: [
          'Cân 150g ức gà',
          'Scan mã vạch hộp cơm',
          'Tìm "dầu oliu 1 muỗng"',
          'Chỉnh thủ công nếu ăn nhiều hơn',
          'Lặp lại 3-5 lần mỗi ngày',
        ],
        outro:
          'Không lạ gì khi ai cũng bỏ cuộc sau 2 tuần. App đáng lẽ giúp bạn thoát skinny fat lại thành một công việc thứ hai.',
      },
      truth: {
        titleLead: 'Thoát skinny fat có công thức rõ ràng.',
        titleAccent: 'Phần khó là làm mỗi ngày.',
        p1: 'Thâm hụt calo nhẹ + đủ protein + tập tạ đều đặn. Đó là recomp. Huấn luyện viên, nghiên cứu, chuyên gia, ai cũng đồng ý. Khoa học không phải vấn đề.',
        p2Before: 'Vấn đề là ',
        p2Emphasis: 'chạy cả 3 cùng lúc, mỗi ngày',
        p2After:
          ' mà không burnout. Bạn cần một hệ thống lo phần tính toán, lên kế hoạch, và điều chỉnh, để việc duy nhất bạn làm là ăn và tập.',
      },
      solution: {
        badge: 'Điểm khác biệt của Nutree',
        titleLead: 'Một tấm ảnh. Không cần quyết định.',
        titleAccent: 'Recomp tự động.',
        intro:
          'Nutree là trợ lý dinh dưỡng AI lo phần suy nghĩ cho bạn. Chụp một tấm ảnh bữa ăn, Nutree nhận diện nguyên liệu, tính protein + deficit, điều chỉnh mục tiêu tự động để recomp thực sự xảy ra.',
        features: [
          {
            icon: '📸',
            title: 'Chụp bữa ăn',
            desc: 'Chụp một tấm. AI phân tích từng nguyên liệu và tính calo, protein, carb, chất béo trong vài giây.',
          },
          {
            icon: '🎯',
            title: 'Mục tiêu tự điều chỉnh',
            desc: 'Trưa ăn nhẹ? Mục tiêu protein bữa tối tự động tăng lên. Nutree giữ bạn đúng nhịp recomp mà không cần tính toán.',
          },
          {
            icon: '⚖️',
            title: 'Ngân sách tuần tự cân bằng',
            desc: 'Một ngày ăn nhiều hoặc ít hơn dự tính? Nutree chia calo dư hoặc thiếu cho các ngày còn lại để ngân sách tuần vẫn khớp. Ngày mai không trở về đúng con số ban đầu.',
          },
          {
            icon: '🍽️',
            title: 'Tự xây dựng bữa ăn healthy',
            desc: 'Tự xây dựng bữa ăn chuẩn calo dựa trên những gì bạn thích, ưu tiên protein, nhận thức deficit, xây cho recomp. Không cần nghĩ nữa.',
          },
        ],
      },
      day: {
        titleLead: 'Một ngày của bạn',
        titleAccent: 'với Nutree.',
        steps: [
          {
            time: 'Buổi sáng',
            text: 'Mở Nutree. Biết ngay ăn gì để bắt đầu ngày, đủ protein, deficit đúng cách. Không Google, không đoán mò.',
          },
          {
            time: 'Buổi trưa',
            text: 'Chụp ảnh đĩa cơm. Log trong 3 giây. Protein và macro còn lại tự cập nhật ngay.',
          },
          {
            time: 'Buổi chiều',
            text: 'Thèm snack? Check protein còn thiếu. Nutree gợi ý món vừa ngân sách và đẩy recomp tiến thêm.',
          },
          {
            time: 'Buổi tối',
            text: 'Mục tiêu đã tự điều chỉnh từ sáng. Gợi ý bữa tối ngon lành sẵn rồi. Bạn cứ ăn, cứ enjoy, vẫn đúng nhịp recomp.',
          },
        ],
        outro:
          'Không cần quyết định gì về đồ ăn. Não rảnh hơn để lo việc thực sự quan trọng, kể cả việc đi tập. Và cấu tạo cơ thể thay đổi không phải vì bạn cố hơn, mà vì hệ thống làm cho nó dễ dàng.',
      },
      journey: {
        badge: 'Lộ trình 3 tháng',
        titleLead: '3 tháng tới của bạn',
        titleAccent: 'thoát khỏi skinny fat sẽ ra sao.',
        intro:
          'Thoát skinny fat không phải sprint. Đó là recomposition chậm, cộng dồn, bền bỉ. Đây là những gì sẽ thay đổi, từng tháng, khi gánh nặng tinh thần biến mất.',
        weekLabel: 'Tháng',
        weeks: [
          {
            title: 'Nền tảng',
            desc: 'Set up hồ sơ trong 90 giây. Log bữa ăn thành thói quen 3 giây. Bạn đạt protein target mỗi ngày, giữ thâm hụt nhẹ, bắt đầu tập có cấu trúc. Cân ít đổi — nhưng cấu tạo cơ thể đã chuyển.',
          },
          {
            title: 'Thay đổi thấy rõ',
            desc: 'Quần áo vừa khác, đặc biệt ở vai và tay. Mặt sắc nét hơn. Bạn thấy đường nét cơ đầu tiên. Mỡ giảm, cơ tăng. Cân có thể y nguyên, đúng cách recomp hoạt động.',
          },
          {
            title: 'Hết skinny fat',
            desc: 'Hình dáng cơ rõ ràng trong áo thun. Mỡ ở mức lean. Nhìn khỏe, không còn mềm. Gánh nặng tinh thần biến mất, thói quen đã khóa, và bạn cuối cùng hiểu cơ thể mình.',
          },
        ],
        outro:
          '3 tháng nữa bạn sẽ hoặc đã dùng thời gian đó, hoặc chưa. Nutree đảm bảo thời gian đó thực sự xây nên cơ thể bạn muốn, không phải chỉ là phiên bản nhỏ hơn của cơ thể cũ.',
      },
      cta: {
        title: 'Thoát skinny fat mà không cần mất trí.',
        subtext:
          'Xây dựng kế hoạch dinh dưỡng cá nhân hóa và có hướng dẫn thông minh hơn cho từng bữa ăn.',
        fineprint: 'Tải miễn phí trên iOS và Android. Giá hiển thị trong app trước khi đăng ký.',
      },
    },
  },
};
