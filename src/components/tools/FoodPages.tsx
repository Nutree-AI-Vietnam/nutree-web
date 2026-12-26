import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { FoodCalorieCard } from '@/components/tools/FoodCalorieCard';
import { FoodDatabaseHub } from '@/components/tools/FoodDatabaseHub';
import { SITE_CONFIG } from '@/lib/constants';
import {
  FOOD_LOCALE_COPY,
  foodHubPath,
  foodHubStructuredData,
  foodItemPath,
  foodItemStructuredData,
  getFoodsForLocale,
  getRelatedFoods,
  type FoodItem,
  type FoodLocale,
} from '@/lib/food-db';

export function FoodHubPageView({ locale }: { locale: FoodLocale }) {
  const copy = FOOD_LOCALE_COPY[locale];
  const foods = getFoodsForLocale(locale);

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={foodHubStructuredData(locale)} />
      <div className="container mx-auto px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-10 xl:px-16">
        <header className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-muted">
            <Link href={locale === 'vi' ? '/' : `/${locale}`} className="hover:text-primary-forest">
              {copy.breadcrumbHome}
            </Link>
            <span>/</span>
            <span className="font-semibold text-primary-forest">{copy.breadcrumbHub}</span>
          </nav>
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary-forest sm:text-4xl md:text-5xl">
            {copy.hubTitle}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{copy.hubIntro}</p>
        </header>

        <section className="mt-10">
          <FoodDatabaseHub locale={locale} foods={foods} />
        </section>

        <section className="mt-14 rounded-3xl bg-primary-forest p-6 text-white sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-extrabold">{copy.ctaHeading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{copy.ctaBody}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.stores.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary-forest transition-opacity hover:opacity-90"
              >
                App Store
              </a>
              <a
                href={SITE_CONFIG.stores.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                Google Play
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function FoodItemPageView({ locale, item }: { locale: FoodLocale; item: FoodItem }) {
  const copy = FOOD_LOCALE_COPY[locale];
  const related = getRelatedFoods(locale, item, 6);
  const faqs = copy.itemFaq(item);

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={foodItemStructuredData(locale, item)} />
      <div className="container mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-6 md:pt-32">
        <header>
          <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted">
            <Link href={locale === 'vi' ? '/' : `/${locale}`} className="hover:text-primary-forest">
              {copy.breadcrumbHome}
            </Link>
            <span>/</span>
            <Link href={foodHubPath(locale)} className="hover:text-primary-forest">
              {copy.breadcrumbHub}
            </Link>
            <span>/</span>
            <span className="font-semibold text-primary-forest">{item.name}</span>
          </nav>

          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary-forest sm:text-4xl">
            {copy.itemH1(item)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {copy.itemMetaDescription(item)}
          </p>
        </header>

        <section className="mt-8">
          <FoodCalorieCard locale={locale} item={item} />
        </section>

        {item.relatedPost && (
          <div className="mt-6">
            <Link
              href={item.relatedPost}
              className="inline-flex items-center rounded-full border border-primary-forest/20 bg-white px-5 py-2.5 text-sm font-bold text-primary-forest shadow-sm transition-colors hover:border-primary-teal"
            >
              {copy.readDeepDive}
            </Link>
          </div>
        )}

        <section className="mt-10 rounded-3xl border border-primary-forest/10 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-xl font-bold text-foreground">FAQ</h2>
          <dl className="mt-4 divide-y divide-primary-forest/10">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                <dt className="font-display text-base font-bold text-foreground">{faq.question}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-foreground">
              {copy.relatedHeading}
            </h2>
            <Link
              href={copy.tdeePath}
              className="text-sm font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-primary-emerald"
            >
              {copy.tdeeLinkLabel}
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((other) => (
              <Link
                key={other.slug}
                href={foodItemPath(locale, other.slug)}
                className="flex items-center justify-between rounded-2xl border border-primary-forest/10 bg-white px-4 py-3.5 shadow-sm transition-colors hover:border-primary-teal"
              >
                <div className="min-w-0 pr-2">
                  <p className="truncate font-display text-sm font-bold text-foreground">
                    {other.name}
                  </p>
                  <p className="truncate text-xs text-muted">{other.servingLabel}</p>
                </div>
                <span className="shrink-0 text-sm font-extrabold tabular-nums text-primary-forest">
                  {other.kcal} kcal
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-3xl bg-primary-forest p-6 text-white sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-lg">
              <h2 className="font-display text-xl font-extrabold sm:text-2xl">{copy.ctaHeading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{copy.ctaBody}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.stores.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary-forest transition-opacity hover:opacity-90"
              >
                App Store
              </a>
              <a
                href={SITE_CONFIG.stores.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                Google Play
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
