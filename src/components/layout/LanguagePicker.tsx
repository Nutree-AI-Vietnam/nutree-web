'use client';

import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { calculatorFromPath, CALCULATOR_PATHS, toolsIndexFromPath, TOOLS_INDEX_PATHS } from '@/lib/calculator-tools';
import { CALORIE_SCANNER_PATH, calorieScannerFromPath, type ScannerLocale } from '@/lib/calorie-scanner-content';
import { EDITORIAL_PATH, editorialFromPath, type EditorialLanguage } from '@/lib/editorial-paths';
import { ABOUT_PATH, aboutFromPath, isAboutLanguage } from '@/lib/about-content';
import { AFFILIATE_PATH, affiliateFromPath, isAffiliateLanguage } from '@/lib/affiliate-content';
import {
  EMBED_LANDING_PATH,
  embedLandingFromPath,
  isEmbedLandingLanguage,
} from '@/lib/embed-landing-content';
import { cn } from '@/lib/cn';
import { compareSwitchTarget } from '@/lib/compare/registry';
import { isBlogLive } from '@/lib/blog-live';
import { BLOG_LOCALES } from '@/lib/blog-locales';
import { HOME_LANGUAGE_LINKS, htmlLang, type HomeLanguage } from '@/lib/intl-languages';
import { pageFamilyFromPath, pageFamilyPath } from '@/lib/intl-page-paths';
import { useLocale } from '@/lib/locale-context';
import { languageSwitchHref } from '@/lib/route-locale';
import { languageWord as zhTwLanguageWord } from '@/lib/locales/zh-tw/language-word';
import { languageWord as koLanguageWord } from '@/lib/locales/ko/language-word';
import { languageWord as thLanguageWord } from '@/lib/locales/th/language-word';
import { languageWord as idLanguageWord } from '@/lib/locales/id/language-word';
import { languageWord as msLanguageWord } from '@/lib/locales/ms/language-word';
import { languageWord as ruLanguageWord } from '@/lib/locales/ru/language-word';
import { languageWord as kmLanguageWord } from '@/lib/locales/km/language-word';
import { languageWord as myLanguageWord } from '@/lib/locales/my/language-word';
import { languageWord as arLanguageWord } from '@/lib/locales/ar/language-word';

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
    </svg>
  );
}

/**
 * Every language as a real link, so the choice works without script and crawlers can follow it.
 * Vietnamese and English keep the current page when it has a twin (the click goes through
 * setLocale, which also stores the choice). The other five have the same calculators (TDEE, BMI, protein), policy, FAQ and
 * account-deletion pages, and lead to that page; anywhere else they lead to their home page. On a
 * blog page, a language whose blog has posts leads to that blog's index; an empty blog is skipped.
 */
function useLanguageOptions() {
  const pathname = usePathname() ?? '/';
  const { language, setLocale } = useLocale();
  const calculator = calculatorFromPath(pathname)?.tool;
  const onToolsIndex = toolsIndexFromPath(pathname) !== undefined;
  const pageFamily = pageFamilyFromPath(pathname)?.family;
  const scanner = calorieScannerFromPath(pathname);
  const editorial = editorialFromPath(pathname);
  const about = aboutFromPath(pathname);
  const affiliate = affiliateFromPath(pathname);
  const embedLanding = embedLandingFromPath(pathname);
  const onBlog = Object.values(BLOG_LOCALES).some(({ path }) => pathname === path || pathname.startsWith(`${path}/`));
  return HOME_LANGUAGE_LINKS.map(({ code, href, name }) => {
    const isSiteLocale = code === 'vi' || code === 'en';
    const blogIndex = onBlog && isBlogLive(code) ? BLOG_LOCALES[code].path : undefined;
    const scannerHref = scanner && (code === 'vi' || code === 'en' || code === 'es') ? CALORIE_SCANNER_PATH[code as ScannerLocale] : undefined;
    const editorialHref =
      editorial && (code === 'vi' || code === 'en' || code === 'es') ? EDITORIAL_PATH[code as EditorialLanguage] : undefined;
    const aboutHref = about && isAboutLanguage(code) ? ABOUT_PATH[code] : undefined;
    const affiliateHref = affiliate && isAffiliateLanguage(code) ? AFFILIATE_PATH[code] : undefined;
    const embedHref = embedLanding && isEmbedLandingLanguage(code) ? EMBED_LANDING_PATH[code] : undefined;
    const intlTarget =
      blogIndex ??
      compareSwitchTarget(pathname, code) ??
      scannerHref ??
      editorialHref ??
      aboutHref ??
      affiliateHref ??
      embedHref ??
      (calculator
        ? CALCULATOR_PATHS[calculator][code]
        : onToolsIndex
          ? TOOLS_INDEX_PATHS[code]
          : pageFamily
            ? pageFamilyPath(pageFamily, code)
            : href);
    const target = isSiteLocale ? languageSwitchHref(pathname, code) : intlTarget;
    const onClick = isSiteLocale
      ? (event: MouseEvent<HTMLAnchorElement>) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
          event.preventDefault();
          setLocale(code);
        }
      : undefined;
    return { code, name, href: target, current: code === language, onClick };
  });
}

function OptionList({ onChoose, large = false }: { onChoose?: () => void; large?: boolean }) {
  const options = useLanguageOptions();
  return (
    <ul className={cn('grid', large ? 'grid-cols-2 gap-2' : 'gap-0.5')}>
      {options.map(({ code, name, href, current, onClick }) => (
        <li key={code}>
          <a
            href={href}
            hrefLang={code}
            lang={htmlLang(code as HomeLanguage)}
            aria-current={current ? 'true' : undefined}
            onClick={(event) => {
              onClick?.(event);
              onChoose?.();
            }}
            className={cn(
              'flex items-center justify-between gap-3 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal',
              large ? 'border px-4 py-3 text-base' : 'px-3 py-2 text-sm',
              current
                ? cn('font-semibold text-primary-forest', large ? 'border-primary-forest bg-primary-forest/5' : 'bg-primary-forest/5')
                : cn('text-foreground hover:bg-primary-forest/5', large && 'border-border')
            )}
          >
            <span>{name}</span>
            {current && <CheckIcon className="h-4 w-4 flex-none" />}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** "Language" in the page's own language, for the picker's accessible name. */
export const LANGUAGE_WORD: Record<HomeLanguage, string> = {
  vi: 'Ngôn ngữ',
  en: 'Language',
  es: 'Idioma',
  fr: 'Langue',
  de: 'Sprache',
  ja: '言語',
  zh: '语言',
  'zh-tw': zhTwLanguageWord,
  ko: koLanguageWord,
  th: thLanguageWord,
  id: idLanguageWord,
  ms: msLanguageWord,
  ru: ruLanguageWord,
  km: kmLanguageWord,
  my: myLanguageWord,
  ar: arLanguageWord,
};

function languageLabel(language: HomeLanguage) {
  return `${LANGUAGE_WORD[language]}: ${HOME_LANGUAGE_LINKS.find((item) => item.code === language)?.name ?? language}`;
}

/** Header control: the current language, opening a panel with all seven. */
export function LanguagePicker() {
  const { language } = useLocale();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const label = languageLabel(language);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={label}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-primary-forest/20 px-3 text-sm font-medium text-foreground transition-colors hover:border-primary-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2"
      >
        <GlobeIcon className="h-4 w-4 text-primary-forest" />
        <span>{language.toUpperCase()}</span>
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className={cn('h-3.5 w-3.5 text-muted transition-transform', open && 'rotate-180')}>
          <path d="M5.2 7.2a1 1 0 0 1 1.4 0L10 10.6l3.4-3.4a1 1 0 1 1 1.4 1.4l-4.1 4.1a1 1 0 0 1-1.4 0L5.2 8.6a1 1 0 0 1 0-1.4Z" />
        </svg>
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute right-0 top-full z-50 mt-2 max-h-[min(70vh,34rem)] w-52 overflow-y-auto overscroll-contain rounded-2xl border border-border bg-white p-1.5 shadow-glass-lg"
      >
        <OptionList onChoose={() => setOpen(false)} />
      </div>
    </div>
  );
}

/** Mobile menu: every language as a two-column grid. */
export function LanguageGrid({ onChoose }: { onChoose?: () => void }) {
  return <OptionList onChoose={onChoose} large />;
}
