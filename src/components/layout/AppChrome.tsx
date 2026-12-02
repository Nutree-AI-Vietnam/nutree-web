'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { htmlLang } from '@/lib/intl-languages';
import { useLocale } from '@/lib/locale-context';

interface AppChromeProps {
  children: React.ReactNode;
}

export function AppChrome({ children }: AppChromeProps) {
  const pathname = usePathname();
  const { language } = useLocale();
  const lang = htmlLang(language);
  const isAdminRoute = pathname?.startsWith('/admin');

  if (isAdminRoute) {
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
