import type { BlogCategory } from './blog-categories';
import { DE_BLOG_LOCALE } from './blog-locale-de';
import { ES_BLOG_LOCALE } from './blog-locale-es';
import { FR_BLOG_LOCALE } from './blog-locale-fr';
import { JA_BLOG_LOCALE } from './blog-locale-ja';
import { ZH_BLOG_LOCALE } from './blog-locale-zh';

/**
 * The blog's languages. Like vinamilk.com.vn/blogs and /en/blogs, each language has its own URL
 * tree, categories, feed and sitemap entries, and a post links to its translations with hreflang.
 * Vietnamese keeps the original /blog URLs, so nothing that already ranks moves.
 *
 * To add a language: add its code to BlogLocale and BLOG_LOCALE_LIST, put its posts in the
 * contentDir, and add one config entry to BLOG_LOCALES (text and categories included). A language
 * of the five intl home pages (es, fr, de, ja, zh) is routed by src/app/(intl)/[lang]/blog, so its
 * `path` must be /<code>/blog.
 *
 * A blog with no published post is hidden: noindex, left out of the sitemap, hreflang and the site
 * navigation (see blogHasPosts in blog.ts and blog-live.ts). Adding the first .mdx file to its
 * contentDir turns all of that off, with no code change.
 */
export type BlogLocale = 'vi' | 'en' | 'es' | 'fr' | 'de' | 'ja' | 'zh';

/** Every language that has a blog, in the order hreflang lists them. */
export const BLOG_LOCALE_LIST: readonly BlogLocale[] = ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'];

export function isBlogLocale(value: string | null | undefined): value is BlogLocale {
  return BLOG_LOCALE_LIST.some((locale) => locale === value);
}

/** Language that search engines get when no listed language matches (hreflang x-default). */
export const DEFAULT_BLOG_LOCALE: BlogLocale = 'vi';

export interface BlogLocaleConfig {
  locale: BlogLocale;
  /** URL of the blog index; posts live at <path>/<slug>. */
  path: string;
  /** Folder of this language's .mdx files, relative to the repo root. */
  contentDir: string;
  /** Route segment for category pages: <path>/<categorySegment>/<category>. */
  categorySegment: string;
  /** Route segment for numbered listing pages: <path>/<pageSegment>/<n>. */
  pageSegment: string;
  feedPath: string;
  name: string;
  /** Search title of the blog index. */
  indexTitle: string;
  description: string;
  /** BCP 47 tag for lang attributes, structured data and the feed. */
  htmlLang: string;
  ogLocale: string;
  /** Locale for Intl date formatting. */
  dateLocale: string;
  /** Language name in its own language, for the language switch. */
  nativeName: string;
  /** Topics of this language's blog. A post's `category` frontmatter is one of their slugs. */
  categories: readonly BlogCategory[];
  /** How reading time is measured: Japanese and Chinese have no spaces, so they count characters. */
  readingSpeed: { unit: 'words' | 'characters'; perMinute: number };
  text: {
    home: string;
    blog: string;
    eyebrow: string;
    topic: string;
    allTopics: string;
    pageWord: string;
    page: (page: number) => string;
    emptyListing: string;
    pagination: string;
    newer: string;
    older: string;
    byline: string;
    published: string;
    updated: string;
    minutesRead: (minutes: number) => string;
    draftBadge: string;
    tags: string;
    toc: string;
    related: string;
    disclaimerLabel: string;
    disclaimer: string;
    disclaimerLink: string;
    opensInNewTab: string;
    footnotes: string;
    footnoteBack: string;
    callout: { tip: string; note: string; warning: string };
    appCtaTitle: string;
    appCtaBody: string;
    appCtaButton: string;
    /** Link text that leads to a post in this language, written in this language. */
    readThisArticle: string;
    /** What follows the health-content disclaimer's link: a full stop, or nothing. */
    disclaimerEnd: string;
    /** Points readers of a smaller blog to another language's blog. */
    otherBlogNote?: { text: string; link: string; locale: BlogLocale };
  };
}

export const BLOG_LOCALES: Record<BlogLocale, BlogLocaleConfig> = {
  vi: {
    locale: 'vi',
    path: '/blog',
    contentDir: 'content/blog',
    categorySegment: 'chu-de',
    pageSegment: 'trang',
    feedPath: '/blog/feed.xml',
    name: 'Blog dinh dưỡng Nutree',
    indexTitle: 'Blog dinh dưỡng Nutree: calo món Việt, giảm cân & thực đơn',
    description:
      'Kiến thức dinh dưỡng dễ áp dụng: calo món Việt, giảm cân và tăng cơ, macro, TDEE và thực đơn lành mạnh, kèm nguồn tham khảo.',
    htmlLang: 'vi',
    ogLocale: 'vi_VN',
    dateLocale: 'vi-VN',
    nativeName: 'Tiếng Việt',
    readingSpeed: { unit: 'words', perMinute: 230 },
    categories: [
      {
        id: 'calo-mon-viet',
        slug: 'calo-mon-viet',
        label: 'Calo món Việt',
        description:
          'Một tô phở, ổ bánh mì hay đĩa cơm tấm có bao nhiêu calo? Bảng calo và dinh dưỡng của các món ăn Việt quen thuộc.',
      },
      {
        id: 'giam-can-tang-co',
        slug: 'giam-can-tang-co',
        label: 'Giảm cân & tăng cơ',
        description:
          'Thâm hụt calo, giảm mỡ, tăng cơ và giữ cân bền vững, giải thích bằng số liệu thay vì mẹo truyền miệng cho người mới.',
      },
      {
        id: 'dinh-duong',
        slug: 'dinh-duong',
        label: 'Dinh dưỡng & đếm calo',
        description:
          'Kiến thức nền về calo, macro, TDEE và cách theo dõi bữa ăn hằng ngày cho người mới bắt đầu giảm cân.',
      },
      {
        id: 'thuc-don',
        slug: 'thuc-don',
        label: 'Thực đơn & ăn lành mạnh',
        description:
          'Thực đơn mẫu, bữa sáng giàu protein, meal prep và mẹo ăn lành mạnh với món Việt cho cả tuần.',
      },
      {
        id: 'ung-dung-ai',
        slug: 'ung-dung-ai',
        label: 'App & công nghệ AI',
        description:
          'Ứng dụng đếm calo, chụp ảnh món ăn bằng AI và cách công nghệ giúp theo dõi dinh dưỡng dễ hơn mỗi ngày.',
      },
      {
        id: 'van-dong',
        slug: 'van-dong',
        label: 'Vận động & tập luyện',
        description:
          'Đi bộ, tập gym, cardio và vận động hằng ngày: tập bao nhiêu là đủ, đốt bao nhiêu calo và bắt đầu thế nào cho an toàn.',
      },
      {
        id: 'song-khoe',
        slug: 'song-khoe',
        label: 'Giấc ngủ, stress & thói quen',
        description:
          'Giấc ngủ, căng thẳng, uống đủ nước và những thói quen nhỏ giúp bạn khoẻ hơn mỗi ngày, kèm nguồn tham khảo.',
      },
    ],
    text: {
      home: 'Trang chủ',
      blog: 'Blog',
      eyebrow: 'Kiến thức dinh dưỡng',
      topic: 'Chủ đề',
      allTopics: 'Tất cả',
      pageWord: 'Trang',
      page: (page) => `Trang ${page}`,
      emptyListing: 'Bài viết đầu tiên sắp lên sóng. Bạn quay lại sau nhé!',
      pagination: 'Phân trang',
      newer: 'Mới hơn',
      older: 'Cũ hơn',
      byline: 'Đội ngũ Nutree',
      published: 'Đăng',
      updated: 'Cập nhật',
      minutesRead: (minutes) => `${minutes} phút đọc`,
      draftBadge: 'Bản nháp: chỉ hiện khi chạy dev, không lên production',
      tags: 'Từ khoá',
      toc: 'Nội dung bài viết',
      related: 'Bài viết liên quan',
      disclaimerLabel: 'Lưu ý về nội dung sức khoẻ',
      disclaimer:
        'Bài viết chỉ nhằm cung cấp thông tin tham khảo, không thay thế chẩn đoán hay tư vấn của bác sĩ hoặc chuyên gia dinh dưỡng. Nếu bạn đang mang thai, cho con bú, có bệnh lý nền hoặc đang dùng thuốc, hãy hỏi ý kiến chuyên gia trước khi thay đổi chế độ ăn. Xem cách Nutree chọn',
      disclaimerLink: 'nguồn khoa học',
      opensInNewTab: '(mở tab mới)',
      footnotes: 'Chú thích',
      footnoteBack: 'Quay lại nội dung',
      callout: { tip: 'Mẹo', note: 'Lưu ý', warning: 'Cảnh báo' },
      appCtaTitle: 'Muốn biết bữa ăn của bạn có bao nhiêu calo?',
      appCtaBody:
        'Chụp ảnh, scan mã vạch hoặc gõ tên món: Nutree tính calo và macro cho bạn, rồi tự điều chỉnh mục tiêu theo tiến độ.',
      appCtaButton: 'Tải ứng dụng Nutree',
      readThisArticle: 'Đọc bài này bằng tiếng Việt',
      disclaimerEnd: '.',
    },
  },
  en: {
    locale: 'en',
    path: '/en/blog',
    contentDir: 'content/blog/en',
    categorySegment: 'topic',
    pageSegment: 'page',
    feedPath: '/en/blog/feed.xml',
    name: 'Nutree Nutrition Blog',
    indexTitle: 'Nutree blog: calorie counting, weight loss and meal plans',
    description:
      'Practical nutrition you can use: calorie counting, weight loss and muscle gain, macros, TDEE, meal plans and AI food tracking, with sources.',
    htmlLang: 'en',
    ogLocale: 'en_US',
    dateLocale: 'en-US',
    nativeName: 'English',
    readingSpeed: { unit: 'words', perMinute: 200 },
    categories: [
      {
        id: 'calo-mon-viet',
        slug: 'vietnamese-food-calories',
        label: 'Vietnamese food calories',
        description:
          'How many calories are in a bowl of pho, a bánh mì or a plate of cơm tấm? Calories and nutrition of everyday Vietnamese dishes.',
      },
      {
        id: 'giam-can-tang-co',
        slug: 'weight-loss-muscle-gain',
        label: 'Weight loss & muscle gain',
        description:
          'Calorie deficits, fat loss, muscle gain and keeping weight off, explained with numbers instead of word-of-mouth tips.',
      },
      {
        id: 'dinh-duong',
        slug: 'nutrition-basics',
        label: 'Nutrition & calorie counting',
        description: 'The basics of calories, macros and TDEE, and how to track your meals day to day.',
      },
      {
        id: 'thuc-don',
        slug: 'meal-plans',
        label: 'Meal plans & healthy eating',
        description:
          'Sample meal plans, high-protein breakfasts, meal prep and healthy everyday swaps.',
      },
      {
        id: 'ung-dung-ai',
        slug: 'ai-calorie-tracking',
        label: 'Apps & AI',
        description:
          'Calorie-counting apps, AI food recognition from photos, and how technology makes tracking nutrition easier.',
      },
      {
        id: 'van-dong',
        slug: 'fitness',
        label: 'Exercise & movement',
        description:
          'Walking, strength training, cardio and everyday movement: how much is enough, what it burns and how to start safely.',
      },
      {
        id: 'song-khoe',
        slug: 'healthy-living',
        label: 'Sleep, stress & habits',
        description:
          'Sleep, stress, hydration and the small daily habits that support your health, explained with sources.',
      },
    ],
    text: {
      home: 'Home',
      blog: 'Blog',
      eyebrow: 'Nutrition know-how',
      topic: 'Topic',
      allTopics: 'All',
      pageWord: 'Page',
      page: (page) => `Page ${page}`,
      emptyListing: 'Our first English article is on its way. Check back soon!',
      pagination: 'Pagination',
      newer: 'Newer',
      older: 'Older',
      byline: 'The Nutree team',
      published: 'Published',
      updated: 'Updated',
      minutesRead: (minutes) => `${minutes} min read`,
      draftBadge: 'Draft: shows in dev only, never in production',
      tags: 'Tags',
      toc: 'In this article',
      related: 'Related articles',
      disclaimerLabel: 'About health content',
      disclaimer:
        'This article is for general information only and does not replace diagnosis or advice from a doctor or dietitian. If you are pregnant, breastfeeding, have a medical condition or take medication, ask a professional before changing your diet. See how Nutree picks its',
      disclaimerLink: 'scientific sources',
      opensInNewTab: '(opens in a new tab)',
      footnotes: 'Footnotes',
      footnoteBack: 'Back to content',
      callout: { tip: 'Tip', note: 'Note', warning: 'Warning' },
      appCtaTitle: 'Want to know how many calories are in your meal?',
      appCtaBody:
        'Snap a photo, scan a barcode or type the dish: Nutree estimates the calories and macros for you, then adjusts your targets as you progress.',
      appCtaButton: 'Download the Nutree app',
      readThisArticle: 'Read this article in English',
      disclaimerEnd: '.',
      otherBlogNote: {
        text: 'More articles are available in Vietnamese.',
        link: 'Read the Vietnamese blog',
        locale: 'vi',
      },
    },
  },
  es: ES_BLOG_LOCALE,
  fr: FR_BLOG_LOCALE,
  de: DE_BLOG_LOCALE,
  ja: JA_BLOG_LOCALE,
  zh: ZH_BLOG_LOCALE,
};
