import type { Metadata } from 'next';
import { AdminCrmPageClient } from './admin-crm-page-client';

export const metadata: Metadata = {
  title: 'CRM người dùng | Nutree Admin',
  robots: { index: false, follow: false },
};

export default function AdminCrmPage() {
  return <AdminCrmPageClient />;
}
