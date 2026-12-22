'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { List } from '@phosphor-icons/react';
import { Logo } from '@/components/ui/Logo';
import { AppleIcon } from '@/components/ui/AppleIcon';
import { AndroidIcon } from '@/components/ui/AndroidIcon';
import { LanguagePicker } from './LanguagePicker';
import { MobileMenu } from './MobileMenu';
import { cn } from '@/lib/cn';
import { ALL_TOOLS_LABEL } from '@/lib/calculator-labels';
import { toolsIndexPath } from '@/lib/calculator-tools';
import { getVisibleNavLinks, SITE_CONFIG } from '@/lib/constants';
import { htmlLang } from '@/lib/intl-languages';
import { useLocale } from '@/lib/locale-context';
import { getNavHref, getNavLabel } from '@/lib/translations';

const pillClass =
  'inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full border border-primary-forest/15 bg-white/80 px-3.5 text-[13px] font-semibold text-primary-forest transition-all duration-200 hover:border-primary-forest/35 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { locale, language, intlHome, t } = useLocale();
  const navLinks = getVisibleNavLinks(language);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  useEffect(() => {
    const sentinel = document.getElementById('top-scroll-sentinel');
    if (sentinel && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        ([entry]) => setIsScrolled(!entry.isIntersecting),
        { threshold: 0 }
      );
      observer.observe(sentinel);
      return () => observer.disconnect();
    }
    return undefined;
  }, []);

  return (
    <>
      {/* Zero-height scroll sentinel: avoids scroll event listener jank */}
      <div
        id="top-scroll-sentinel"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 h-12 w-full"
      />
      <header
        lang={htmlLang(language)}
        className={cn(
          'fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 backdrop-blur-xl',
          isScrolled
            ? 'border-primary-forest/15 bg-[#FAF9F6]/95 shadow-[0_8px_24px_-16px_rgba(26,71,57,0.2)]'
            : 'border-primary-forest/10 bg-[#EEF4F0]/90'
        )}
      >
        <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex h-16 items-center justify-between md:h-[72px]">
            <Logo size="sm" />

            {/* Desktop Navigation — strictly single-line */}
            <nav className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={getNavHref(link.href, locale, intlHome)}
                  className="whitespace-nowrap font-body text-[14px] font-medium text-[#2D2926]/75 transition-colors duration-200 hover:text-primary-forest"
                >
                  {getNavLabel(link.href, t.nav)}
                </Link>
              ))}
              <Link
                href={toolsIndexPath(language)}
                className="whitespace-nowrap font-body text-[14px] font-medium text-[#2D2926]/75 transition-colors duration-200 hover:text-primary-forest"
              >
                {ALL_TOOLS_LABEL[language]}
              </Link>
            </nav>

            {/* Desktop: language picker + store links */}
            <div className="hidden items-center gap-2.5 md:flex">
              <LanguagePicker />

              <a
                href={SITE_CONFIG.stores.appStore}
                aria-label={t.common.appStoreDownloadLabel}
                className={pillClass}
                data-cta-placement="header"
              >
                <AppleIcon className="h-4 w-4" />
                <span className="hidden xl:inline">App Store</span>
              </a>
              <a
                href={SITE_CONFIG.stores.googlePlay}
                aria-label={t.common.googlePlayDownloadLabel}
                className={pillClass}
                data-cta-placement="header"
              >
                <AndroidIcon className="h-4 w-4" />
                <span className="hidden xl:inline">Google Play</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full text-primary-forest transition-colors hover:bg-primary-forest/5 md:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
            >
              <List size={24} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && <MobileMenu onClose={closeMobileMenu} />}
    </>
  );
}
