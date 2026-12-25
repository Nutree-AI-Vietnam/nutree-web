import type { Metadata } from 'next';
import { AdminAffiliateApplicationsPageClient } from './admin-affiliate-applications-page-client';

export const metadata: Metadata = {
  title: 'Quản trị đơn đăng ký cộng tác | Nutree',
  robots: {
    index: false,
    follow: false,
  },
  alternates: { canonical: '/admin/affiliate-applications' },
};

export default function AdminAffiliateApplicationsPage() {
  return <AdminAffiliateApplicationsPageClient />;
}
