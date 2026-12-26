import { BLOG_LOCALES } from './blog-locales';
import { isBlogLive } from './blog-live';
import { isIntlBlogLanguage } from './intl-languages';
import { WHY_COPY_EN, WHY_COPY_VI, type WhyCopy } from './why-content';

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
 * the English ones, except the blog of a language that has its own and already has posts (such as
 * '/ja' → '/ja/blog'); while that blog is empty the link stays the English blog.
 */
export function getNavHref(href: string, locale: Locale, intlHome?: string): string {
  if (intlHome && href.startsWith('/#')) return `${intlHome}${href.slice(1)}`;
  const intlLanguage = intlHome?.slice(1);
  if (href === '/blog' && isIntlBlogLanguage(intlLanguage) && isBlogLive(intlLanguage)) return BLOG_LOCALES[intlLanguage].path;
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
  whyNutree: WhyCopy;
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
        'Not another calorie counter. Nutree is an AI calorie scanner, macro tracker, and meal assistant that adapts your daily targets and plans your meals automatically.',
      primaryCta: 'Build my plan',
      primaryCtaHint: 'Answer a few questions and get a plan built around your body and goal.',
      orDownload: 'or get the app',
      trustBadges: {
        personalizedPlan: 'Personalized Premium plans',
        languages: '16 Languages',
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
          title: '16 Languages',
          description:
            'Use Nutree in English, Vietnamese, Spanish, French, German, Japanese, Simplified or Traditional Chinese, Korean, Thai, Indonesian, Malay, Russian, Khmer, Burmese, or Arabic — with dark/light themes and metric/imperial support.',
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
      body: 'PostHog measures visits by default so we can improve the site. TikTok and Google cookies for ads stay off unless you allow them. Reject turns visit measurement off.',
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
              answer: 'The Nutree app supports 16 languages: English, Vietnamese, Spanish, French, German, Japanese, Simplified Chinese, Traditional Chinese, Korean, Thai, Indonesian, Malay, Russian, Khmer, Burmese, and Arabic. The main pages of nutreeai.com are available in the same 16 languages; the blog is in English, Vietnamese and Japanese.',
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
              answer: 'Use manual text entry to describe your meal. The AI handles most food descriptions in the app’s 16 languages.',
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
              answer: 'No. Nutree has no free plan. Nutree is available through personalized Premium plans. Your price and billing terms are shown before you subscribe.',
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
              answer: 'Nutree supports a refund within 14 days of purchase. This covers VietQR and web purchases, Google Play, and the App Store. For App Store purchases, Apple decides the refund under its own process at reportaproblem.apple.com. For Google Play, request a refund in Google Play; within 48 hours of a charge, Google reviews those requests. After 48 hours, contact Nutree. Cancelling a Google Play subscription stops renewals but does not by itself refund a charge already made. Paddle is the merchant of record for web checkout, and the buyer terms are at https://www.paddle.com/legal/buyer-terms. That reference does not waive a consumer right the law does not allow to be waived. VietQR does not renew automatically. Help: https://m.me/1019820571221637 or support@nutreeai.com. Published steps: nutreeai.com/cancellation.',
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
              answer: 'Yes. Your data is stored securely on our cloud servers. Nutree does not sell personal data. Data is shared only with the service providers needed to run Nutree, as listed in the Privacy Policy: https://nutreeai.com/en/privacy.',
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
    whyNutree: WHY_COPY_EN,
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
        languages: '16 ngôn ngữ',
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
          title: '16 ngôn ngữ',
          description:
            'Dùng Nutree bằng tiếng Anh, Việt, Tây Ban Nha, Pháp, Đức, Nhật, Trung giản thể, Trung phồn thể, Hàn, Thái, Indonesia, Mã Lai, Nga, Khmer, Miến Điện hoặc Ả Rập — kèm giao diện tối/sáng và đơn vị tùy chọn.',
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
      body: 'PostHog đo lượt truy cập theo mặc định để Nutree cải thiện trang. Cookie TikTok và Google cho quảng cáo chỉ bật khi bạn cho phép. Từ chối sẽ tắt đo lượt truy cập.',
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
              answer: 'App Nutree hỗ trợ 16 ngôn ngữ: tiếng Anh, Việt, Tây Ban Nha, Pháp, Đức, Nhật, Trung giản thể, Trung phồn thể, Hàn, Thái, Indonesia, Mã Lai, Nga, Khmer, Miến Điện và Ả Rập. Các trang chính của nutreeai.com có đủ 16 ngôn ngữ này; blog có tiếng Anh, tiếng Việt và tiếng Nhật.',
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
              answer: 'Dùng chức năng nhập văn bản thủ công để mô tả bữa ăn. AI xử lý được hầu hết các mô tả thức ăn trong 16 ngôn ngữ của app.',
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
              answer: 'Không. Nutree không có gói miễn phí. Nutree cung cấp các gói Premium được cá nhân hóa. Giá và điều khoản thanh toán được hiển thị trước khi bạn đăng ký.',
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
              answer: 'Nutree hỗ trợ hoàn tiền trong vòng 14 ngày kể từ ngày mua. Phạm vi gồm giao dịch VietQR và thanh toán web, Google Play và App Store. Với giao dịch App Store, Apple quyết định việc hoàn tiền theo quy trình riêng của Apple tại reportaproblem.apple.com. Với Google Play, gửi yêu cầu hoàn tiền trong Google Play; trong 48 giờ kể từ khi trừ tiền, Google xem xét các yêu cầu đó. Sau 48 giờ, liên hệ Nutree. Hủy gói Google Play chỉ dừng gia hạn, không tự hoàn lại số tiền đã trừ. Paddle là đơn vị bán hàng của thanh toán web, và điều khoản người mua nằm ở https://www.paddle.com/legal/buyer-terms. Việc dẫn điều khoản đó không từ bỏ quyền người tiêu dùng mà pháp luật không cho phép từ bỏ. VietQR không tự động gia hạn. Hỗ trợ: https://m.me/1019820571221637 hoặc support@nutreeai.com. Các bước đã công bố: nutreeai.com/cancellation.',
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
              answer: 'Có. Dữ liệu của bạn được lưu trữ an toàn trên máy chủ đám mây. Nutree không bán dữ liệu cá nhân. Dữ liệu chỉ được chia sẻ với các nhà cung cấp dịch vụ cần thiết để vận hành Nutree, như đã nêu trong Chính sách bảo mật: https://nutreeai.com/privacy.',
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
    whyNutree: WHY_COPY_VI,
  },
};
