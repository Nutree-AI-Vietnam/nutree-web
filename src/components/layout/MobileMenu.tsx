'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { X } from '@phosphor-icons/react';
import { Logo } from '@/components/ui/Logo';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { LanguageGrid } from './LanguagePicker';
import { ALL_TOOLS_LABEL } from '@/lib/calculator-labels';
import { toolsIndexPath } from '@/lib/calculator-tools';
import { getVisibleNavLinks } from '@/lib/constants';
import { useLocale } from '@/lib/locale-context';
import { getNavHref, getNavLabel } from '@/lib/translations';

interface MobileMenuProps {
  /** Keep this stable (useCallback): the open/close effect below depends on it. */
  onClose: () => void;
}

const STAGGER_MS = 70;

const rowDelay = (index: number) => ({ animationDelay: `${index * STAGGER_MS}ms` });

export function MobileMenu({ onClose }: MobileMenuProps) {
  const { locale, language, intlHome, t } = useLocale();
  const navLinks = getVisibleNavLinks(language);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="menu-overlay-in fixed inset-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-xl md:hidden"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b border-primary-forest/10 px-4">
          <Logo size="sm" />
          <button
            ref={closeRef}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-primary-forest transition-colors hover:bg-primary-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={22} weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-8">
          {navLinks.map((link, index) => (
            <div key={link.href} className="menu-item-in" style={rowDelay(index)}>
              <Link
                href={getNavHref(link.href, locale, intlHome)}
                className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-forest transition-colors hover:text-primary-emerald"
                onClick={onClose}
              >
                {getNavLabel(link.href, t.nav)}
              </Link>
            </div>
          ))}
          <div className="menu-item-in" style={rowDelay(navLinks.length)}>
            <Link
              href={toolsIndexPath(language)}
              className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-forest transition-colors hover:text-primary-emerald"
              onClick={onClose}
            >
              {ALL_TOOLS_LABEL[language]}
            </Link>
          </div>

          {/* Language picker */}
          <div className="menu-item-in mt-2 w-full max-w-xs" style={rowDelay(navLinks.length)}>
            <LanguageGrid onChoose={onClose} />
          </div>

          {/* Store badges */}
          <div className="menu-item-in mt-2 w-full max-w-xs" style={rowDelay(navLinks.length + 1)}>
            <StoreBadges onClick={onClose} className="justify-center" placement="header" />
          </div>
        </nav>
      </div>
    </div>
  );
}
