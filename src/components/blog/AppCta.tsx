import { StoreBadges } from '@/components/ui/StoreBadges';
import { BLOG_LOCALES, type BlogLocale } from '@/lib/blog-locales';

/** Mid-article app promotion, written in MDX as <AppCta /> on its own line. */
export function AppCta({ locale = 'vi' }: { locale?: BlogLocale }) {
  const { text } = BLOG_LOCALES[locale];

  return (
    <aside className="my-10 overflow-hidden rounded-3xl bg-gradient-brand px-6 py-7 text-white shadow-glass-lg md:px-8 md:py-8">
      <p className="text-balance font-display text-xl font-bold leading-snug md:text-2xl">
        {text.appCtaTitle}
      </p>
      <p className="mt-2 max-w-xl leading-relaxed text-white/85">
        {text.appCtaBody}
      </p>
      <p className="mt-6 text-sm font-medium text-white/90">{text.appCtaButton}</p>
      <div className="mt-3">
        <StoreBadges size="sm" placement="blog_mid" />
      </div>
    </aside>
  );
}
