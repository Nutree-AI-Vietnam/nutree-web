import Link from 'next/link';
import {
  HOME_TOOLS_HEADING,
  homeToolLinks,
  homeToolsHub,
  isHomeToolsLanguage,
} from '@/lib/home-tools';
import type { HomeLanguage } from '@/lib/intl-languages';

const cardClass =
  'flex h-full items-center rounded-3xl bg-white p-6 font-display text-lg font-bold text-primary-forest ring-1 ring-primary-forest/10 transition-shadow hover:ring-primary-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal';

const hubClass =
  'inline-flex min-h-11 items-center rounded-full bg-primary-forest px-5 text-base font-semibold text-white transition-colors hover:bg-primary-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2';

/** Free-tool links between the feature studio and the comparison. Plain links, in the HTML. */
export function HomeTools({ language }: { language: HomeLanguage }) {
  if (!isHomeToolsLanguage(language)) return null;

  const heading = HOME_TOOLS_HEADING[language];
  const hub = homeToolsHub(language);

  return (
    <section aria-labelledby="home-tools-heading" className="section-padding bg-[#EEF4F0]">
      <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="home-tools-heading" className="section-title">
            {heading}
          </h2>
          <Link href={hub.href} className={hubClass}>
            {hub.label}
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeToolLinks(language).map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={cardClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
