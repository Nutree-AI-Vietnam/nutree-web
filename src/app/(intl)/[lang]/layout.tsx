import { notFound } from 'next/navigation';
import { RootDocument } from '@/components/layout/RootDocument';
import { htmlLang, INTL_LANGUAGES, isIntlLanguage } from '@/lib/intl-languages';
import { englishRootMetadata, rootViewport } from '@/lib/root-metadata';
import '../../globals.css';

// Icons, robots and the metadata base are shared with English; the page sets its own title,
// description and hreflang.
export const metadata = englishRootMetadata;
export const viewport = rootViewport;

// Only the five listed languages exist. Any other single-segment path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return INTL_LANGUAGES.map((lang) => ({ lang }));
}

export default async function IntlLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isIntlLanguage(lang)) notFound();
  // These pages run as English everywhere except their text, so the stored language is 'en'.
  return (
    <RootDocument lang={htmlLang(lang)} initialLocale="en">
      {children}
    </RootDocument>
  );
}
