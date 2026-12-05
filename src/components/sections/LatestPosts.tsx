import Link from 'next/link';
import { PostCard } from '@/components/blog/PostCard';
import { getAllPosts, getPostBySlug, type BlogPost } from '@/lib/blog';
import { BLOG_LOCALES, type BlogLocale } from '@/lib/blog-locales';

const COPY = {
  vi: {
    eyebrow: 'Blog dinh dưỡng',
    title: 'Calo món Việt, giảm cân và thực đơn',
    subtitle: 'Bài mới từ blog Nutree: mỗi món bao nhiêu calo, cách tính TDEE, macro và ăn sao cho đúng mục tiêu.',
    all: 'Xem tất cả bài viết',
  },
  en: {
    eyebrow: 'Nutrition blog',
    title: 'Calorie counting, weight loss and meal plans',
    subtitle: 'New from the Nutree blog: calories in everyday foods and how to eat for your goal.',
    all: 'See all articles',
  },
  es: {
    eyebrow: 'Blog de nutrición',
    title: 'Calorías, pérdida de peso y menús',
    subtitle: 'Novedades del blog de Nutree: calorías de los alimentos de cada día y cómo comer según tu objetivo.',
    all: 'Ver todos los artículos',
  },
  fr: {
    eyebrow: 'Blog nutrition',
    title: 'Calories, perte de poids et menus',
    subtitle: 'Les nouveautés du blog Nutree : les calories des aliments du quotidien et comment manger selon votre objectif.',
    all: 'Voir tous les articles',
  },
  de: {
    eyebrow: 'Ernährungsblog',
    title: 'Kalorien, Abnehmen und Ernährungspläne',
    subtitle: 'Neu im Nutree Blog: Kalorien alltäglicher Lebensmittel und wie du dich passend zu deinem Ziel ernährst.',
    all: 'Alle Artikel ansehen',
  },
  zh: {
    eyebrow: '营养博客',
    title: '卡路里、减脂与饮食计划',
    subtitle: 'Nutree 博客新文章：日常食物的热量，以及如何根据目标安排饮食。',
    all: '查看全部文章',
  },
  ja: {
    eyebrow: '栄養ブログ',
    title: 'カロリー、PFCバランス、AI食事記録',
    subtitle: 'Nutreeブログの新着記事：身近な食べ物のカロリーや、目標に合わせた食べ方を解説します。',
    all: '記事をすべて見る',
  },
} as const;

/** The post about the product itself leads the Vietnamese row; the newest posts fill the rest. */
const PINNED_SLUG: Partial<Record<BlogLocale, string>> = { vi: 'app-tinh-calo-bang-hinh-anh' };
const POST_COUNT = 6;

function homePosts(locale: BlogLocale): BlogPost[] {
  const pinnedSlug = PINNED_SLUG[locale];
  const pinned = pinnedSlug ? getPostBySlug(locale, pinnedSlug) : undefined;
  const newest = getAllPosts(locale).filter((post) => post.slug !== pinned?.slug);
  return [...(pinned ? [pinned] : []), ...newest].slice(0, POST_COUNT);
}

/**
 * Links from the home page to the blog. The home page is where the site's links from other sites
 * point, so posts linked here are found and crawled sooner than through /blog alone.
 */
export function LatestPosts({ language }: { language: BlogLocale }) {
  const posts = homePosts(language);
  if (posts.length === 0) return null;
  const copy = COPY[language];

  return (
    <section aria-labelledby="home-blog" className="section-padding relative bg-[#F4F8F5]">
      <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="max-w-2xl">
          <h2 id="home-blog" className="section-title text-balance">
            {copy.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#5C5652]">{copy.subtitle}</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} headingLevel="h3" />
          ))}
        </div>
        <p className="mt-10">
          <Link
            href={BLOG_LOCALES[language].path}
            className="inline-flex items-center gap-2 rounded-full border border-primary-forest/20 bg-white px-6 py-3 text-sm font-semibold text-primary-forest transition-all duration-200 hover:border-primary-forest hover:bg-primary-forest hover:text-white active:scale-[0.98]"
          >
            {copy.all}
            <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
