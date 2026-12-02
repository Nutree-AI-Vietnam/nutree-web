import { RootDocument } from '@/components/layout/RootDocument';
import { rootViewport, vietnameseRootMetadata } from '@/lib/root-metadata';
import '../globals.css';

/**
 * Vietnamese pages whose language comes from the URL alone: the home page, the blog and
 * /delete-account. Unlike `(vi)/layout.tsx`, this layout reads neither the request path nor the
 * language cookie, so these pages are built once and served from the CDN edge nearest the visitor.
 * (Rendered per request they came from the single function region, about 300 ms slower from
 * Vietnam.) The redirect of `/` to `/en` for English visitors lives in the middleware and is
 * unaffected.
 */
export const metadata = vietnameseRootMetadata;
export const viewport = rootViewport;

export default function VietnameseStaticLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="vi" initialLocale="vi">{children}</RootDocument>;
}
