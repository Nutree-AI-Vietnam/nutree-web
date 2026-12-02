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
    <section aria-labelledby="home-blog" className="section-padding relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="max-w-2xl">
          <p className="section-eyebrow">{copy.eyebrow}</p>
          <h2 id="home-blog" className="section-title text-balance">
            {copy.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.subtitle}</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} headingLevel="h3" />
          ))}
        </div>
        <p className="mt-10">
          <Link
            href={BLOG_LOCALES[language].path}
            className="inline-flex items-center gap-2 rounded-full border border-primary-forest/25 bg-white px-6 py-3 text-sm font-semibold text-primary-forest transition-colors hover:border-primary-forest hover:bg-primary-forest/5"
          >
            {copy.all}
            <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
