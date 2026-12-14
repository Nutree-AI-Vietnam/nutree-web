import type { ReactNode } from 'react';
import { Noto_Sans_Arabic } from 'next/font/google';
import localFont from 'next/font/local';
import { AppChrome } from '@/components/layout/AppChrome';
import { AdAttribution } from '@/components/providers/AdAttribution';
import { CookieConsent } from '@/components/providers/CookieConsent';
import { PostHogProvider } from '@/components/providers/PostHogProvider';
import { TikTokEvents } from '@/components/providers/TikTokEvents';
import { WebMcpTools } from '@/components/providers/WebMcpTools';
import { AI_CATALOG_PATH } from '@/lib/agent-discovery/constants';
import { LocaleProvider } from '@/lib/locale-context';
import type { Locale } from '@/lib/translations';

/**
 * Every file here is a weight the homepage paints above the fold, so each one is preloaded:
 * 400 the hero subheadline (no weight class, so normal), 500 header nav and the hero trust line
 * (`font-medium`), 600 the badge and primary button (`font-semibold`), 700 the tagline
 * (`font-bold`), 800 the display lines (`font-extrabold`). These five files are the whole family;
 * nothing else is shipped to drop.
 */
const beVietnamPro = localFont({
  src: [
    { path: '../../app/fonts/BeVietnamPro-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../app/fonts/BeVietnamPro-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../app/fonts/BeVietnamPro-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../../app/fonts/BeVietnamPro-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../app/fonts/BeVietnamPro-ExtraBold.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-be-vietnam',
  display: 'swap',
  preload: true,
});

/*
 * Burmese, Khmer and Thai, which Be Vietnam Pro does not cover. Each is a variable font (weights
 * 400–800) cut to its script's block, with `unicode-range` set, so a browser downloads one only on
 * a page that has that script, and Latin text keeps Be Vietnam Pro. Not preloaded for the same
 * reason. See src/app/fonts/README.md.
 */
const notoSansMyanmar = localFont({
  src: '../../app/fonts/NotoSansMyanmar.woff2',
  weight: '400 800',
  variable: '--font-noto-myanmar',
  display: 'swap',
  preload: false,
  declarations: [{ prop: 'unicode-range', value: 'U+1000-104F, U+200C-200D, U+25CC' }],
});

const notoSansKhmer = localFont({
  src: '../../app/fonts/NotoSansKhmer.woff2',
  weight: '400 800',
  variable: '--font-noto-khmer',
  display: 'swap',
  preload: false,
  declarations: [{ prop: 'unicode-range', value: 'U+1780-17FF, U+19E0-19FF, U+200C-200D, U+25CC' }],
});

const notoSansThai = localFont({
  src: '../../app/fonts/NotoSansThai.woff2',
  weight: '400 800',
  variable: '--font-noto-thai',
  display: 'swap',
  preload: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0E01-0E5B, U+200C-200D, U+25CC' }],
});

/* Arabic is not subset locally (no fonttools in this environment). Google's Noto Sans Arabic
   covers the script, weights 400–800, and is not preloaded. */
const notoSansArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-noto-arabic',
  display: 'swap',
  preload: false,
});

const FONT_VARIABLES = [beVietnamPro, notoSansMyanmar, notoSansKhmer, notoSansThai, notoSansArabic]
  .map((font) => font.variable)
  .join(' ');

export function RootDocument({
  lang,
  initialLocale,
  children,
}: {
  /** The `lang` attribute; a home page in another language passes its own, such as 'es'. */
  lang: string;
  initialLocale?: Locale;
  children: ReactNode;
}) {
  return (
    <html
      lang={lang}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`${FONT_VARIABLES} scroll-pt-16 md:scroll-pt-20 motion-safe:scroll-smooth`}
    >
      {/* App Router root layout: next/head is Pages-Router only; Next merges Metadata into <head>. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <link rel="ai-catalog" href={AI_CATALOG_PATH} />
      </head>
      <body className="flex min-h-screen flex-col">
        <WebMcpTools />
        <TikTokEvents />
        <AdAttribution />
        <PostHogProvider>
          <LocaleProvider initialLocale={initialLocale ?? (lang === 'en' ? 'en' : 'vi')}>
            <CookieConsent />
            <AppChrome>{children}</AppChrome>
          </LocaleProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}
