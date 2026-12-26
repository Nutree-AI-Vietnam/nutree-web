'use client';

import type { MouseEvent } from 'react';
import Link from 'next/link';
import { EnvelopeSimple, SlidersHorizontal } from '@phosphor-icons/react';
import { BoCongThuongBadge } from '@/components/ui/BoCongThuongBadge';
import { Logo } from '@/components/ui/Logo';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { cn } from '@/lib/cn';
import { LEGAL_COMPANY, LEGAL_LINKS } from '@/lib/legal-company';
import { HOME_LANGUAGE_LINKS, htmlLang, isIntlLanguage, type HomeLanguage } from '@/lib/intl-languages';
import { pageFamilyPath } from '@/lib/intl-page-paths';
import { INTL_PAGES_UI } from '@/lib/intl-pages-ui';
import { INTL_LEGAL_SLUGS } from '@/lib/intl-pages/types';
import { useLocale } from '@/lib/locale-context';
import { ABOUT_LINK_LABEL, aboutPath } from '@/lib/about-content';
import { AFFILIATE_LINK_LABEL, affiliatePath, isAffiliateLanguage } from '@/lib/affiliate-content';
import { calculatorName } from '@/lib/calculator-content';
import { ALL_TOOLS_LABEL } from '@/lib/calculator-labels';
import { CALCULATOR_PATHS, CALCULATOR_TOOLS, toolsIndexPath } from '@/lib/calculator-tools';
import { CALORIE_SCANNER_PATH, isScannerLocale } from '@/lib/calorie-scanner-content';
import { EDITORIAL_LINK_LABEL, EDITORIAL_PATH, isEditorialLanguage } from '@/lib/editorial-paths';
import { COMPARE_LINK_LABEL } from '@/lib/compare/link-labels';
import { compareIndexAvailable, compareIndexPath } from '@/lib/compare/registry';
import { openCookieConsent } from '@/lib/cookie-consent-store';
import { privacyAwareHref } from '@/lib/privacy-path';
import { getNavHref } from '@/lib/translations';
import { footerGroupTitles as zhTwFooterGroupTitles } from '@/lib/locales/zh-tw/footer-titles';
import { footerGroupTitles as koFooterGroupTitles } from '@/lib/locales/ko/footer-titles';
import { footerGroupTitles as thFooterGroupTitles } from '@/lib/locales/th/footer-titles';
import { footerGroupTitles as idFooterGroupTitles } from '@/lib/locales/id/footer-titles';
import { footerGroupTitles as msFooterGroupTitles } from '@/lib/locales/ms/footer-titles';
import { footerGroupTitles as ruFooterGroupTitles } from '@/lib/locales/ru/footer-titles';
import { footerGroupTitles as kmFooterGroupTitles } from '@/lib/locales/km/footer-titles';
import { footerGroupTitles as myFooterGroupTitles } from '@/lib/locales/my/footer-titles';
import { footerGroupTitles as arFooterGroupTitles } from '@/lib/locales/ar/footer-titles';

export const FOOTER_GROUP_TITLES: Record<HomeLanguage, { product: string; tools: string; policies: string }> = {
  vi: { product: 'Khám phá', tools: 'Công cụ sức khỏe', policies: 'Chính sách' },
  en: { product: 'Explore', tools: 'Health calculators', policies: 'Policies' },
  es: { product: 'Explorar', tools: 'Calculadoras', policies: 'Políticas' },
  fr: { product: 'Explorer', tools: 'Calculateurs', policies: 'Politiques' },
  de: { product: 'Entdecken', tools: 'Gesundheitsrechner', policies: 'Richtlinien' },
  ja: { product: '製品情報', tools: '健康計算ツール', policies: '規約とポリシー' },
  zh: { product: '探索', tools: '健康计算工具', policies: '政策与条款' },
  'zh-tw': zhTwFooterGroupTitles,
  ko: koFooterGroupTitles,
  th: thFooterGroupTitles,
  id: idFooterGroupTitles,
  ms: msFooterGroupTitles,
  ru: ruFooterGroupTitles,
  km: kmFooterGroupTitles,
  my: myFooterGroupTitles,
  ar: arFooterGroupTitles,
};

const linkClass =
  'inline-flex min-h-8 items-center text-[13.5px] text-[#5C5652] transition-colors duration-150 hover:text-primary-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:rounded';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t, locale, language, intlHome, setLocale } = useLocale();
  const legalLocale = locale === 'vi' ? 'vi' : 'en';
  const companyName = legalLocale === 'vi' ? LEGAL_COMPANY.legalName : LEGAL_COMPANY.legalNameEn;
  const taxIssuedPlace =
    legalLocale === 'vi' ? LEGAL_COMPANY.taxIssuedPlace : LEGAL_COMPANY.taxIssuedPlaceEn;
  const address = legalLocale === 'vi' ? LEGAL_COMPANY.address : LEGAL_COMPANY.addressEn;
  const groupTitles = FOOTER_GROUP_TITLES[language];

  const intlUi = isIntlLanguage(language) ? INTL_PAGES_UI[language] : undefined;
  const policyLinks = intlUi
    ? INTL_LEGAL_SLUGS.map((slug) => ({ href: pageFamilyPath(slug, language), label: intlUi.legalLinks[slug] }))
    : LEGAL_LINKS.map((item) => ({ href: privacyAwareHref(item.href, legalLocale), label: item.label[legalLocale] }));
  const faqHref = intlUi ? pageFamilyPath('faq', language) : privacyAwareHref('/faq', locale);
  const deleteAccountHref = intlUi
    ? pageFamilyPath('delete-account', language)
    : locale === 'en'
      ? '/en/delete-account'
      : '/delete-account';

  const handleLanguageClick = (code: HomeLanguage) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (code !== 'vi' && code !== 'en') return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    setLocale(code);
  };

  return (
    <footer
      lang={htmlLang(language)}
      className="border-t border-[#D8D3CE]/80 bg-[linear-gradient(180deg,#FAF9F6_0%,#F2F6F3_100%)]"
    >
      <div className="container mx-auto max-w-[1380px] px-4 pb-10 pt-14 sm:px-6 lg:px-10 xl:px-14">
        {/* Top 4-column structured navigation grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.95fr_0.95fr] lg:gap-10">
          {/* Column 1: Brand, contact & store badges */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Logo size="md" linkHome={false} />
            <p className="max-w-sm text-[13.5px] leading-relaxed text-[#5C5652]">
              {t.footer.description}
            </p>
            <a
              href={`mailto:${LEGAL_COMPANY.email}`}
              className="inline-flex min-h-9 items-center gap-2 text-[13.5px] font-semibold text-primary-forest transition-colors hover:text-primary-teal"
            >
              <EnvelopeSimple size={16} weight="duotone" aria-hidden="true" />
              <span>{LEGAL_COMPANY.email}</span>
            </a>
            <div className="pt-1">
              <StoreBadges size="sm" placement="footer" />
            </div>
          </div>

          {/* Column 2: Explore / Product */}
          <div>
            <p className="font-display text-[13px] font-bold text-primary-forest">
              {groupTitles.product}
            </p>
            <ul className="mt-3.5 space-y-1.5">
              {isScannerLocale(language) && (
                <li>
                  <Link
                    href={CALORIE_SCANNER_PATH[language]}
                    className={cn(linkClass, 'font-semibold text-primary-forest')}
                  >
                    {language === 'vi' ? 'App scan calo AI' : language === 'es' ? 'Escáner de calorías con IA' : 'AI Calorie Scanner'}
                  </Link>
                </li>
              )}
              <li>
                <Link href={pageFamilyPath('why', language)} className={linkClass}>
                  {t.footer.why}
                </Link>
              </li>
              <li>
                <Link href={pageFamilyPath('research', language)} className={linkClass}>
                  {t.footer.research}
                </Link>
              </li>
              <li>
                <Link href={getNavHref('/blog', locale, intlHome)} className={linkClass}>
                  {t.footer.blog}
                </Link>
              </li>
              {compareIndexAvailable(language) && (
                <li>
                  <Link href={compareIndexPath(language)} className={linkClass}>
                    {COMPARE_LINK_LABEL[language]}
                  </Link>
                </li>
              )}
              <li>
                <Link href={faqHref} className={linkClass}>
                  {t.footer.faq}
                </Link>
              </li>
              <li>
                <Link href={pageFamilyPath('contact', language)} className={linkClass}>
                  {t.footer.contact}
                </Link>
              </li>
              <li>
                <Link href={aboutPath(language)} className={linkClass}>
                  {ABOUT_LINK_LABEL[language]}
                </Link>
              </li>
              {isAffiliateLanguage(language) && (
                <li>
                  <Link href={affiliatePath(language)} className={linkClass}>
                    {AFFILIATE_LINK_LABEL[language]}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Health Calculators */}
          <div>
            <p className="font-display text-[13px] font-bold text-primary-forest">
              {groupTitles.tools}
            </p>
            <ul className="mt-3.5 space-y-1.5">
              <li>
                <Link
                  href={toolsIndexPath(language)}
                  className={cn(linkClass, 'font-semibold text-primary-forest')}
                >
                  {ALL_TOOLS_LABEL[language]}
                </Link>
              </li>
              {CALCULATOR_TOOLS.map((tool) => (
                <li key={tool}>
                  <Link href={CALCULATOR_PATHS[tool][language]} className={linkClass}>
                    {calculatorName(tool, language)}
                  </Link>
                </li>
              ))}
              {language === 'vi' ? (
                <>
                  <li>
                    <Link href="/thuc-don-giam-can" className={linkClass}>
                      Thực đơn giảm cân
                    </Link>
                  </li>
                  <li>
                    <Link href="/bang-calo-mon-viet" className={linkClass}>
                      Bảng calo món ăn Việt Nam
                    </Link>
                  </li>
                  <li>
                    <Link href="/ngan-sach-calo-tuan" className={linkClass}>
                      Mô phỏng ngân sách calo tuần
                    </Link>
                  </li>
                  <li>
                    <Link href="/bao-cao-an-uong-2026" className={linkClass}>
                      Báo cáo ăn uống 2026
                    </Link>
                  </li>
                  <li>
                    <Link href="/calo" className={linkClass}>
                      Tra cứu calo thực phẩm (50+ món)
                    </Link>
                  </li>
                </>
              ) : language === 'en' ? (
                <li>
                  <Link href="/en/calories" className={linkClass}>
                    Food Calorie Database
                  </Link>
                </li>
              ) : language === 'ja' ? (
                <li>
                  <Link href="/ja/calories" className={linkClass}>
                    食品カロリー一覧
                  </Link>
                </li>
              ) : language === 'ko' ? (
                <li>
                  <Link href="/ko/calories" className={linkClass}>
                    음식 칼로리 데이터베이스
                  </Link>
                </li>
              ) : language === 'es' ? (
                <li>
                  <Link href="/es/calories" className={linkClass}>
                    Tabla de calorías de alimentos
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>

          {/* Column 4: Policies & Legal */}
          <div>
            <p className="font-display text-[13px] font-bold text-primary-forest">
              {groupTitles.policies}
            </p>
            <nav
              aria-label={intlUi ? intlUi.legalPolicies : legalLocale === 'vi' ? 'Chính sách pháp lý' : 'Legal policies'}
              className="mt-3.5 flex flex-col gap-1.5"
            >
              {policyLinks.map((item) => (
                <Link key={item.href} href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              ))}
              {isEditorialLanguage(language) && (
                <Link href={EDITORIAL_PATH[language]} className={linkClass}>
                  {EDITORIAL_LINK_LABEL[language]}
                </Link>
              )}
              <Link href={deleteAccountHref} className={linkClass}>
                {t.footer.deleteAccount}
              </Link>
              <button
                type="button"
                onClick={() => openCookieConsent()}
                className="mt-1 inline-flex min-h-9 w-fit items-center gap-1.5 rounded-full border border-primary-forest/15 bg-white px-3 text-[12.5px] font-semibold text-primary-forest transition-colors hover:border-primary-forest/35 hover:bg-primary-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
              >
                <SlidersHorizontal size={13} weight="bold" aria-hidden="true" />
                <span>{t.footer.cookieChoices}</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Dedicated Company Legal & Compliance Strip */}
        <div className="mt-10 flex flex-col justify-between gap-5 rounded-[22px] border border-[#D8D3CE]/75 bg-white/80 p-5 md:flex-row md:items-center md:px-6">
          <div className="space-y-1.5 text-[12.5px] leading-relaxed text-[#5C5652]">
            <p className="font-display text-[13.5px] font-bold text-[#2D2926]">
              {companyName}
            </p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <span>
                <strong className="font-semibold text-[#2D2926]">{t.footer.taxId}:</strong>{' '}
                <span className="tabular-nums">{LEGAL_COMPANY.taxId}</span>
              </span>
              <span>
                <strong className="font-semibold text-[#2D2926]">{t.footer.taxIssuedDate}:</strong>{' '}
                <span className="tabular-nums">{LEGAL_COMPANY.taxIssuedDate}</span>
              </span>
              <span>
                <strong className="font-semibold text-[#2D2926]">{t.footer.taxIssuedPlace}:</strong>{' '}
                {taxIssuedPlace}
              </span>
            </p>
            <p className="text-[#6B655F]">{address}</p>
          </div>

          {language === 'vi' && (
            <div className="shrink-0">
              <BoCongThuongBadge alt={t.footer.bctBadgeAlt} />
            </div>
          )}
        </div>

        {/* Bottom Copyright + Quick Legal + 7-Language Switcher */}
        <div className="mt-8 flex flex-col gap-5 border-t border-[#D8D3CE]/65 pt-7">
          <div className="flex flex-col items-start justify-between gap-3 text-[13px] text-[#5C5652] md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <p>&copy; {currentYear} {t.footer.copyright}</p>
              <p className="text-xs text-[#6B655F]">
                Powered by{' '}
                <a
                  href="https://platform.fatsecret.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-primary-forest"
                >
                  fatsecret Platform API
                </a>
              </p>
            </div>
          </div>

          {/* 7-language crawler & user switcher bar */}
          <nav
            aria-label="Languages"
            className="flex flex-wrap items-center gap-1.5 text-xs"
          >
            {HOME_LANGUAGE_LINKS.map(({ code, href, name }) => {
              const current = code === language;
              return (
                <a
                  key={code}
                  href={href}
                  hrefLang={code}
                  lang={htmlLang(code)}
                  onClick={handleLanguageClick(code)}
                  aria-current={current ? 'true' : undefined}
                  className={cn(
                    'rounded-full px-3 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal',
                    current
                      ? 'bg-primary-forest font-semibold text-white'
                      : 'text-[#5C5652] hover:bg-primary-forest/10 hover:text-primary-forest'
                  )}
                >
                  {name}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </footer>
  );
}
