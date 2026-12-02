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
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-emerald">{copy.eyebrow}</p>
          <h2 id="home-blog" className="mt-3 text-balance font-display text-3xl font-bold text-foreground md:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.subtitle}</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} headingLevel="h3" />
          ))}
        </div>
        <p className="mt-10 text-center">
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
