'use client';

import { useCallback, useEffect, useState } from 'react';
import { AdminBanner } from '@/components/admin/AdminBanner';
import { AdminPageShell } from '@/components/admin/AdminPageShell';
import { CrmSegmentPanel } from '@/components/admin/crm/CrmSegmentPanel';
import { CrmUserTable } from '@/components/admin/crm/CrmUserTable';
import { SORT_OPTIONS, STATUS_META, STATUS_ORDER } from '@/components/admin/crm/crm-meta';
import { MealCatalogPagination } from '@/components/admin/MealCatalogPagination';
import { Button, Card, Field, inputClass } from '@/components/admin/ui/AdminUi';
import { adminErrorMessage, useAdminSession } from '@/hooks/useAdminSession';
import { cn } from '@/lib/cn';
import { crmDataApiUrl, crmUsersToCsv, fetchAllCrmUsers, fetchCrmCounts, fetchCrmUsers } from '@/lib/crm-data-api';
import type { CrmCounts, CrmListParams, CrmListResponse, CrmSegment, CrmStatus } from '@/types/crm-admin';

const PAGE_SIZE = 50;
const NUMBER = new Intl.NumberFormat('vi-VN');

const INITIAL: CrmListParams = {
  q: '',
  statuses: [],
  segments: [],
  platform: 'all',
  sort: 'priority',
  ascending: true,
  limit: PAGE_SIZE,
  offset: 0,
};

export function AdminCrmPageClient() {
  const [params, setParams] = useState<CrmListParams>(INITIAL);
  const [search, setSearch] = useState('');
  const [list, setList] = useState<CrmListResponse | null>(null);
  const [counts, setCounts] = useState<CrmCounts | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const admin = useAdminSession({
    onReset: () => {
      setList(null);
      setCounts(null);
      setError(null);
    },
    onReload: () => setReloadKey((value) => value + 1),
  });
  const { environment, getValidToken, session } = admin;
  const isConfigured = Boolean(crmDataApiUrl(environment));

  useEffect(() => {
    if (!session || !isConfigured) return;
    let cancelled = false;
    setIsLoading(true);
    setError(null);
    getValidToken()
      .then((token) => fetchCrmUsers(params, token, environment))
      .then((result) => {
        if (!cancelled) setList(result);
      })
      .catch((requestError: unknown) => {
        if (!cancelled) setError(adminErrorMessage(requestError));
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [environment, getValidToken, isConfigured, params, reloadKey, session]);

  useEffect(() => {
    if (!session || !isConfigured) return;
    let cancelled = false;
    getValidToken()
      .then((token) => fetchCrmCounts(token, environment))
      .then((result) => {
        if (!cancelled) setCounts(result);
      })
      .catch(() => {
        // The list shows the error; the counts just stay empty.
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- counts follow the target, not the filters
  }, [environment, isConfigured, reloadKey, session]);

  const update = useCallback((change: Partial<CrmListParams>) => {
    setParams((current) => ({ ...current, offset: 0, ...change }));
  }, []);

  const toggleStatus = (status: CrmStatus) =>
    update({
      statuses: params.statuses.includes(status)
        ? params.statuses.filter((value) => value !== status)
        : [...params.statuses, status],
    });

  const showSegment = (segment: CrmSegment) => {
    update({ segments: [segment], statuses: [], sort: 'priority', ascending: true });
    document.getElementById('crm-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const exportCsv = useCallback(
    async (override?: Partial<CrmListParams>) => {
      setIsExporting(true);
      setError(null);
      try {
        const token = await getValidToken();
        const { limit: _limit, offset: _offset, ...filters } = { ...params, ...override };
        const rows = await fetchAllCrmUsers(filters, token, environment);
        const blob = new Blob([crmUsersToCsv(rows)], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const tag = override?.segments?.[0] ?? 'filtered';
        link.href = url;
        link.download = `nutree-crm-${environment}-${tag}-${new Date().toISOString().slice(0, 10)}.csv`;
        link.click();
        URL.revokeObjectURL(url);
      } catch (requestError) {
        setError(adminErrorMessage(requestError));
      } finally {
        setIsExporting(false);
      }
    },
    [environment, getValidToken, params]
  );

  const total = list?.total ?? 0;
  const page = Math.floor(params.offset / PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const hasFilters = params.q || params.statuses.length || params.segments.length || params.platform !== 'all';

  return (
    <AdminPageShell
      admin={admin}
      current="/admin/crm"
      title="CRM người dùng"
      description="Ai đang có gói, ai chưa, ai hết hạn — và nên gửi email cho ai trước. Đọc thẳng từ Neon Data API bằng tài khoản Google admin, không qua backend. Không tính tài khoản ẩn danh, đã xóa và giao dịch sandbox."
      actions={
        <Button icon="refresh" onClick={() => setReloadKey((value) => value + 1)} disabled={!session || !isConfigured}>
          Tải lại
        </Button>
      }
    >
      {!isConfigured && (
        <AdminBanner
          tone="warning"
          title="Chưa nối Data API"
          message={`Đặt NEXT_PUBLIC_NEON_DATA_API_${environment.toUpperCase()}_URL để đọc CRM trên ${environment.toUpperCase()}.`}
        />
      )}
      {error && <AdminBanner tone="error" title="Không tải được CRM" message={error} />}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
        {STATUS_ORDER.map((status) => {
          const selected = params.statuses.includes(status);
          return (
            <button
              key={status}
              type="button"
              onClick={() => toggleStatus(status)}
              aria-pressed={selected}
              title={STATUS_META[status].hint}
              className={cn(
                'rounded-[4px] border bg-[#FBF9F4] p-4 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4336]',
                selected ? 'border-[#1B4336] ring-1 ring-[#1B4336]' : 'border-[#E3DDD2] hover:border-[#1B4336]'
              )}
            >
              <p className="text-[13px] text-[#5C6B62]">{STATUS_META[status].label}</p>
              {counts ? (
                <p className="mt-2 text-[26px] font-medium leading-none tracking-[-0.03em] text-[#1A2820] tabular-nums">
                  {NUMBER.format(counts.byStatus[status] ?? 0)}
                </p>
              ) : (
                <div className="mt-2 h-[26px] w-16 animate-pulse rounded-[4px] bg-[#E7E1D6]" />
              )}
            </button>
          );
        })}
      </div>

      <CrmSegmentPanel
        counts={counts}
        isExporting={isExporting}
        onShow={showSegment}
        onExport={(segment) => void exportCsv({ segments: [segment], statuses: [] })}
      />

      <Card>
        <form
          id="crm-list"
          className="grid scroll-mt-6 gap-3 p-4 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))_auto] md:items-end"
          onSubmit={(event) => {
            event.preventDefault();
            update({ q: search });
          }}
        >
          <Field label="Tìm email">
            <input
              className={inputClass}
              type="search"
              value={search}
              placeholder="ten@gmail.com"
              onChange={(event) => setSearch(event.target.value)}
            />
          </Field>
          <Field label="Nền tảng">
            <select
              className={inputClass}
              value={params.platform}
              onChange={(event) => update({ platform: event.target.value as CrmListParams['platform'] })}
            >
              <option value="all">Tất cả</option>
              <option value="ios">iOS</option>
              <option value="android">Android</option>
              <option value="web">Web</option>
            </select>
          </Field>
          <Field label="Sắp xếp theo">
            <select
              className={inputClass}
              value={params.sort}
              onChange={(event) => {
                const sort = event.target.value as CrmListParams['sort'];
                update({ sort, ascending: sort === 'priority' });
              }}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Thứ tự">
            <select
              className={inputClass}
              value={params.ascending ? 'asc' : 'desc'}
              onChange={(event) => update({ ascending: event.target.value === 'asc' })}
            >
              <option value="desc">Mới / nhiều nhất trước</option>
              <option value="asc">Cũ / ít nhất trước</option>
            </select>
          </Field>
          <div className="flex gap-2">
            <Button type="submit" icon="search" disabled={!session || !isConfigured}>
              Tìm
            </Button>
            <Button icon="file" isBusy={isExporting} disabled={!session || !isConfigured || !total} onClick={() => void exportCsv()}>
              CSV
            </Button>
          </div>
        </form>
        {hasFilters && (
          <div className="flex flex-wrap items-center gap-2 border-t border-[#E3DDD2] px-4 py-2 text-xs text-[#5C6B62]">
            <span>Đang lọc:</span>
            {params.q && <span>email chứa “{params.q}”</span>}
            {params.statuses.map((status) => (
              <span key={status}>{STATUS_META[status].label}</span>
            ))}
            {params.segments.map((segment) => (
              <span key={segment}>nhóm {segment}</span>
            ))}
            {params.platform !== 'all' && <span>{params.platform}</span>}
            <button
              type="button"
              className="ml-auto cursor-pointer underline underline-offset-2 hover:text-[#1A2820]"
              onClick={() => {
                setSearch('');
                setParams(INITIAL);
              }}
            >
              Bỏ lọc
            </button>
          </div>
        )}
      </Card>

      <CrmUserTable items={list?.items ?? null} isLoading={isLoading} />

      {total > 0 && (
        <MealCatalogPagination
          isLoading={isLoading}
          page={page}
          totalPages={totalPages}
          total={total}
          visibleStart={params.offset + 1}
          visibleEnd={Math.min(params.offset + PAGE_SIZE, total)}
          onPrevious={() => setParams((current) => ({ ...current, offset: Math.max(0, current.offset - PAGE_SIZE) }))}
          onNext={() => setParams((current) => ({ ...current, offset: current.offset + PAGE_SIZE }))}
        />
      )}
    </AdminPageShell>
  );
}
