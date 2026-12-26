import { NextRequest, NextResponse } from 'next/server';
import { isMarkdownNegotiablePath, prefersMarkdown } from '@/lib/agent-discovery/markdown-negotiation';
import {
  ENGLISH_ENTRY_PRIVATE_CACHE,
  explicitEnglishEntrySetsPreference,
  HOME_PATH,
  isSpeculativeRequest,
  rootLanguageDecision,
  visitorCountry,
} from '@/lib/home-language';
import { localePreferenceCookie, readLocaleCookie } from '@/lib/locale-preference';
import { consentRegionCookie, isEeaOrUkCountry, readConsentRegion } from '@/lib/cookie-consent';
import { isNoindexLocalePath, NOINDEX_ROBOTS_TAG } from '@/lib/noindex-locales';
import { pageLanguageDependsOnCookie } from '@/lib/route-locale';

const ADMIN_HOST = 'admin.nutreeai.com';
const WWW_HOST = 'www.nutreeai.com';
const CANONICAL_HOST = 'nutreeai.com';
const ADMIN_HOME_PATH = '/admin';
const PATHNAME_HEADER = 'x-nutree-pathname';

function hostnameFromRequest(request: NextRequest) {
  return request.headers.get('host')?.split(':')[0].toLowerCase();
}

function nextWithPath(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(PATHNAME_HEADER, request.nextUrl.pathname);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (pageLanguageDependsOnCookie(request.nextUrl.pathname)) {
    response.headers.append('Vary', 'Cookie');
  }
  if (isMarkdownNegotiablePath(request.nextUrl.pathname)) {
    response.headers.append('Vary', 'Accept');
  }
  if (isNoindexLocalePath(request.nextUrl.pathname)) {
    response.headers.set('X-Robots-Tag', NOINDEX_ROBOTS_TAG);
  }
  const country = visitorCountry(request.headers);
  if (country) {
    const region = isEeaOrUkCountry(country) ? 'eea' : 'row';
    if (readConsentRegion(request.headers.get('cookie')) !== region) {
      response.headers.append(
        'Set-Cookie',
        consentRegionCookie(region, request.nextUrl.protocol === 'https:')
      );
    }
  }
  return response;
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const hostname = hostnameFromRequest(request);

  if (hostname === WWW_HOST) {
    const destination = new URL(request.url);
    destination.protocol = 'https:';
    destination.host = CANONICAL_HOST;
    return NextResponse.redirect(destination, 301);
  }

  if (hostname === ADMIN_HOST) {
    if (pathname === HOME_PATH.vi) return NextResponse.rewrite(new URL(ADMIN_HOME_PATH, request.url));
    return NextResponse.next();
  }

  // Markdown for Agents: serve text/markdown when explicitly requested via Accept: text/markdown,
  // keeping HTML as the default for browsers and general clients.
  if (
    (request.method === 'GET' || request.method === 'HEAD') &&
    isMarkdownNegotiablePath(pathname) &&
    prefersMarkdown(request.headers.get('accept'))
  ) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = '/api/agent-markdown';
    rewriteUrl.search = `?path=${encodeURIComponent(pathname)}`;
    return NextResponse.rewrite(rewriteUrl);
  }

  if (explicitEnglishEntrySetsPreference(pathname, request.headers.get('user-agent'), request.headers)) {
    if (readLocaleCookie(request.headers.get('cookie')) !== 'en') {
      const response = nextWithPath(request);
      response.headers.append('Set-Cookie', localePreferenceCookie('en', request.nextUrl.protocol === 'https:'));
      response.headers.set('Cache-Control', ENGLISH_ENTRY_PRIVATE_CACHE['cache-control']);
      response.headers.set('Vary', `${ENGLISH_ENTRY_PRIVATE_CACHE.vary}, Accept`);
      return response;
    }
  }

  if (pathname !== HOME_PATH.vi) return nextWithPath(request);

  // A prefetch of `/` while the cookie is English used to answer with a redirect. The client
  // then reused that redirect after the visitor chose Vietnamese, so the switch appeared broken.
  if (isSpeculativeRequest(request.headers)) return nextWithPath(request);

  const decision = rootLanguageDecision({
    cookieHeader: request.headers.get('cookie'),
    acceptLanguage: request.headers.get('accept-language'),
    userAgent: request.headers.get('user-agent'),
    country: visitorCountry(request.headers),
  });
  if (decision.action === 'stay') return nextWithPath(request);

  const destination = request.nextUrl.clone();
  destination.pathname = HOME_PATH.en;
  const response = NextResponse.redirect(destination, 302);
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('Vary', 'Accept, Cookie, Accept-Language, CF-IPCountry');
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
