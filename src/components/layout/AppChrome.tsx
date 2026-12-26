'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { htmlLang } from '@/lib/intl-languages';
import { LUCKY_WHEEL_PATH } from '@/lib/lucky-wheel';
import { useLocale } from '@/lib/locale-context';

interface AppChromeProps {
  children: React.ReactNode;
}

export function AppChrome({ children }: AppChromeProps) {
  const pathname = usePathname();
  const { language } = useLocale();
  const lang = htmlLang(language);
  // The admin console, and the spin wheel, which fills the phone screen so it can be filmed.
  const isBare = pathname?.startsWith('/admin') || pathname === LUCKY_WHEEL_PATH;

  if (isBare) {
    return <main lang={lang} className="min-h-screen flex-1">{children}</main>;
  }

  return (
    <>
      <Header />
      <main lang={lang} className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
