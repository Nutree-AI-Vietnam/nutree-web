import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { parseLocalePreference } from '@/lib/locale-preference';
import { createPageMetadata } from '@/lib/seo';
import { translations } from '@/lib/translations';
import { MuaGoiPageClient } from './mua-goi-page-client';

const VIETNAMESE_PURCHASE_METADATA = createPageMetadata({
  title: 'Mua gói Nutree Premium 899.000đ/năm và kích hoạt trên app | Nutree',
  description:
    'Mua gói năm Nutree Premium 899.000đ/năm chỉ với email và nhận ngay link kích hoạt vào ứng dụng. Xem chính sách thanh toán, hủy và hoàn tiền trước khi mua.',
  path: '/mua-goi',
});

export async function generateMetadata(): Promise<Metadata> {
  const saved = parseLocalePreference((await cookies()).get('nutree-locale')?.value);
  if (saved !== 'en') return VIETNAMESE_PURCHASE_METADATA;
  const english = translations.en;
  return createPageMetadata({
    title: `${english.nav.purchase} | Nutree`,
    description:
      'Get the Nutree Premium yearly plan and activate directly in the Nutree app. Read the payment, cancellation and refund policies before you buy.',
    path: '/mua-goi',
    ogLocale: 'en_US',
  });
}

export default async function MuaGoiPage() {
  const saved = parseLocalePreference((await cookies()).get('nutree-locale')?.value);
  return <MuaGoiPageClient serverLocale={saved ?? 'vi'} />;
}
