'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AdminBanner } from '@/components/admin/AdminBanner';
import { AdminPageShell } from '@/components/admin/AdminPageShell';
import { MealCatalogPagination } from '@/components/admin/MealCatalogPagination';
import { Button, inputClass } from '@/components/admin/ui/AdminUi';
import { adminErrorMessage, useAdminSession } from '@/hooks/useAdminSession';
import {
  affiliateApplicationsCsv,
  fetchAffiliateApplications,
} from '@/lib/affiliate-application-admin-api';
import { AFFILIATE_MARKETS } from '@/lib/affiliate-content';
import type {
  AffiliateApplicationAdmin,
  AffiliateApplicationListResponse,
} from '@/types/affiliate-application-admin';

const PAGE_SIZE = 50;
const DATE_FORMAT = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Saigon',
});

const emptyData: AffiliateApplicationListResponse = {
  items: [],
  total: 0,
  limit: PAGE_SIZE,
  offset: 0,
};

function formatWhen(value: string | null): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return DATE_FORMAT.format(date);
}

export function AdminAffiliateApplicationsPageClient() {
  const [market, setMarket] = useState('all');
  const [utmSource, setUtmSource] = useState('');
  const [page, setPage] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);
  const [data, setData] = useState<AffiliateApplicationListResponse>(emptyData);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const latestRequest = useRef(0);

  const resetPageData = useCallback(() => {
    setPage(0);
    setData(emptyData);
    setError(null);
  }, []);
  const reload = useCallback(() => setReloadKey((value) => value + 1), []);
  const admin = useAdminSession({ onReset: resetPageData, onReload: reload });
  const { environment, getValidToken, isPreviewMode, session } = admin;

  const load = useCallback(async () => {
    if (isPreviewMode || !session) {
      setIsLoading(false);
      return;
    }
    const request = ++latestRequest.current;
    setIsLoading(true);
    setError(null);
    try {
      const token = await getValidToken();
      const response = await fetchAffiliateApplications(
        {
          limit: PAGE_SIZE,
          offset: page * PAGE_SIZE,
          market: market === 'all' ? undefined : market,
          utmSource,
        },
        token,
        environment
      );
      if (request === latestRequest.current) setData(response);
    } catch (requestError) {
      if (request === latestRequest.current) setError(adminErrorMessage(requestError));
    } finally {
      if (request === latestRequest.current) setIsLoading(false);
    }
  }, [environment, getValidToken, isPreviewMode, market, page, session, utmSource]);

  useEffect(() => {
    void load();
  }, [load, reloadKey]);

  const exportCsv = useCallback(async () => {
    if (isPreviewMode || !session) return;
    try {
      const token = await getValidToken();
      const collected: AffiliateApplicationAdmin[] = [];
      let offset = 0;
      let total = Infinity;
      while (offset < total && collected.length < 2000) {
        const response = await fetchAffiliateApplications(
          {
            limit: 200,
            offset,
            market: market === 'all' ? undefined : market,
            utmSource,
          },
          token,
          environment
        );
        collected.push(...response.items);
        total = response.total;
        offset += response.limit;
        if (response.items.length === 0) break;
      }
      const blob = new Blob([affiliateApplicationsCsv(collected)], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'affiliate-applications.csv';
      link.click();
      URL.revokeObjectURL(url);
    } catch (requestError) {
      setError(adminErrorMessage(requestError));
    }
  }, [environment, getValidToken, isPreviewMode, market, session, utmSource]);

  const totalPages = Math.max(1, Math.ceil(data.total / PAGE_SIZE));
  const visibleStart = data.total === 0 ? 0 : data.offset + 1;
  const visibleEnd = Math.min(data.offset + data.items.length, data.total);

  return (
    <AdminPageShell
      admin={admin}
      current="/admin/affiliate-applications"
      title="Đơn đăng ký cộng tác"
      description="Đơn từ trang affiliate. Lọc theo thị trường hoặc utm_source, rồi xuất CSV nếu cần."
      actions={
        <Button variant="secondary" onClick={() => void exportCsv()} disabled={isPreviewMode || !session}>
          Xuất CSV
        </Button>
      }
    >
      {isPreviewMode && (
        <AdminBanner
          tone="warning"
          title="Chưa cấu hình backend"
          message="Hãy đặt NEXT_PUBLIC_MEALTRACK_API_URL hoặc bật admin proxy để xem đơn đăng ký."
        />
      )}
      <div className="flex flex-wrap gap-2">
        <select
          className={`${inputClass} w-auto`}
          value={market}
          onChange={(event) => {
            setPage(0);
            setMarket(event.target.value);
          }}
        >
          <option value="all">Mọi thị trường</option>
          {AFFILIATE_MARKETS.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <input
          className={`${inputClass} max-w-xs`}
          placeholder="Lọc utm_source"
          value={utmSource}
          onChange={(event) => {
            setPage(0);
            setUtmSource(event.target.value);
          }}
        />
      </div>
      {error && <AdminBanner tone="error" title="Không tải được đơn đăng ký" message={error} />}
      <MealCatalogPagination
        isLoading={isLoading}
        page={page}
        totalPages={totalPages}
        total={data.total}
        visibleStart={visibleStart}
        visibleEnd={visibleEnd}
        onPrevious={() => setPage((value) => Math.max(0, value - 1))}
        onNext={() => setPage((value) => value + 1)}
      />
      {!isLoading && data.items.length === 0 && !error ? (
        <p className="border border-[#E3DDD2] bg-[#FBF9F4] p-6 text-sm text-[#5C6B62]">Chưa có đơn nào.</p>
      ) : (
        <section className="overflow-x-auto border border-[#E3DDD2] bg-[#FBF9F4]">
          <table className="w-full min-w-[960px] border-collapse text-left text-sm">
            <thead className="border-b border-[#E3DDD2] text-xs uppercase tracking-[0.08em] text-[#53635B]">
              <tr>
                <th className="px-4 py-3 font-semibold">Khi gửi</th>
                <th className="px-4 py-3 font-semibold">Tên</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Nền tảng</th>
                <th className="px-4 py-3 font-semibold">Thị trường</th>
                <th className="px-4 py-3 font-semibold">utm_source</th>
                <th className="px-4 py-3 font-semibold">utm_content</th>
                <th className="px-4 py-3 font-semibold">Kênh</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item) => (
                <tr key={item.id} className="border-b border-[#E3DDD2] last:border-0">
                  <td className="px-4 py-3 whitespace-nowrap">{formatWhen(item.created_at)}</td>
                  <td className="px-4 py-3">{item.name}</td>
                  <td className="px-4 py-3">{item.email}</td>
                  <td className="px-4 py-3">{item.platform}</td>
                  <td className="px-4 py-3">{item.market}</td>
                  <td className="px-4 py-3">{item.utm_source || '—'}</td>
                  <td className="px-4 py-3">{item.utm_content || '—'}</td>
                  <td className="px-4 py-3">
                    <a href={item.channel_url} className="underline underline-offset-2" rel="noreferrer" target="_blank">
                      {item.channel_url}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </AdminPageShell>
  );
}
