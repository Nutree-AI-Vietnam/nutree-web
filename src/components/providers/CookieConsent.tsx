'use client';

import { useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { LUCKY_WHEEL_PATH } from '@/lib/lucky-wheel';
import { useLocale } from '@/lib/locale-context';
import { privacyPath } from '@/lib/privacy-path';
import {
  chooseCookieConsent,
  getCookieConsentServerSnapshot,
  getCookieConsentSnapshot,
  hydrateCookieConsent,
  subscribeCookieConsent,
} from '@/lib/cookie-consent-store';

export function CookieConsent() {
  const { t, locale } = useLocale();
  // The admin console is a staff tool, not the marketing site: no banner there.
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin') ?? false;
  // The spin wheel's button sits at the bottom of a phone screen, so the card goes to the top there.
  const position = pathname === LUCKY_WHEEL_PATH ? 'top-3 sm:top-4' : 'bottom-3 sm:bottom-4';
  const { hydrated, bannerOpen } = useSyncExternalStore(
    subscribeCookieConsent,
    getCookieConsentSnapshot,
    getCookieConsentServerSnapshot
  );

  useEffect(() => {
    hydrateCookieConsent();
  }, []);

  if (isAdmin || !hydrated || !bannerOpen) return null;

  // A small card in the bottom-left corner on wider screens and a slim bar on phones, so it does
  // not cover the page. PostHog starts by default; Reject opts out. TikTok and Google stay off until Allow.
  return (
    <section
      aria-label={t.cookies.title}
      className={cn(
        'fixed inset-x-3 z-50 rounded-2xl border border-border bg-white/95 p-4 shadow-glass-lg backdrop-blur sm:inset-x-auto sm:left-4 sm:max-w-sm',
        position
      )}
    >
      <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <span aria-hidden="true">🍪</span>
        {t.cookies.title}
      </p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
        {t.cookies.body}{' '}
        <Link className="font-medium text-primary-forest underline underline-offset-2" href={privacyPath(locale)}>
          {t.cookies.privacy}
        </Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          className="min-h-10 rounded-full border border-primary-forest/30 px-3 text-sm font-semibold text-primary-forest transition-colors hover:border-primary-forest"
          onClick={() => chooseCookieConsent('denied')}
        >
          {t.cookies.reject}
        </button>
        <button
          type="button"
          className="min-h-10 rounded-full bg-primary-forest px-3 text-sm font-semibold text-white transition-colors hover:bg-primary-emerald"
          onClick={() => chooseCookieConsent('accepted')}
        >
          {t.cookies.accept}
        </button>
      </div>
    </section>
  );
}
