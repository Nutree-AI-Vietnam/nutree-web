import localFont from 'next/font/local';
import { rootViewport } from '@/lib/root-metadata';
import '../globals.css';

const beVietnamPro = localFont({
  src: [
    { path: '../fonts/BeVietnamPro-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/BeVietnamPro-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/BeVietnamPro-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/BeVietnamPro-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../fonts/BeVietnamPro-ExtraBold.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-be-vietnam',
  display: 'swap',
});

const notoSansMyanmar = localFont({
  src: '../fonts/NotoSansMyanmar.woff2',
  weight: '400 800',
  variable: '--font-noto-myanmar',
  display: 'swap',
  preload: false,
  declarations: [{ prop: 'unicode-range', value: 'U+1000-104F, U+200C-200D, U+25CC' }],
});

const notoSansKhmer = localFont({
  src: '../fonts/NotoSansKhmer.woff2',
  weight: '400 800',
  variable: '--font-noto-khmer',
  display: 'swap',
  preload: false,
  declarations: [{ prop: 'unicode-range', value: 'U+1780-17FF, U+19E0-19FF, U+200C-200D, U+25CC' }],
});

const notoSansThai = localFont({
  src: '../fonts/NotoSansThai.woff2',
  weight: '400 800',
  variable: '--font-noto-thai',
  display: 'swap',
  preload: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0E01-0E5B, U+200C-200D, U+25CC' }],
});

const FONT_VARIABLES = [beVietnamPro, notoSansMyanmar, notoSansKhmer, notoSansThai]
  .map((font) => font.variable)
  .join(' ');

export const viewport = rootViewport;

/**
 * Minimal document for `/embed/*`: calculator only. No header, footer, cookie banner,
 * popups, or the main-site analytics providers (embed analytics is opt-in and cookieless).
 */
export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={FONT_VARIABLES}>
      <body className="min-h-0 bg-[#EEF4F0] text-foreground antialiased">{children}</body>
    </html>
  );
}
