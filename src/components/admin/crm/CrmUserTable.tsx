import { SEGMENT_META, STATUS_META } from '@/components/admin/crm/crm-meta';
import { Badge, EmptyState } from '@/components/admin/ui/AdminUi';
import type { CrmUser } from '@/types/crm-admin';

const DATE = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium' });
const DAY_MS = 86_400_000;

function formatDate(value: string | null): string {
  return value ? DATE.format(new Date(value)) : '—';
}

/** "3 ngày trước" / "còn 5 ngày" next to a date, so urgency reads at a glance. */
function relativeDays(value: string | null): string {
  if (!value) return '';
  const days = Math.round((new Date(value).getTime() - Date.now()) / DAY_MS);
  if (days === 0) return 'hôm nay';
  return days > 0 ? `còn ${days} ngày` : `${-days} ngày trước`;
}

const SKELETON_ROWS = Array.from({ length: 8 }, (_, index) => index);

export function CrmUserTable({ items, isLoading }: { items: CrmUser[] | null; isLoading: boolean }) {
  if (!isLoading && items && items.length === 0) {
    return (
      <section className="border border-[#E3DDD2] bg-[#FBF9F4]">
        <EmptyState title="Không có người dùng khớp bộ lọc">Bỏ bớt bộ lọc hoặc đổi từ khóa email.</EmptyState>
      </section>
    );
  }

  return (
    <section className="overflow-x-auto border border-[#E3DDD2] bg-[#FBF9F4]" aria-busy={isLoading}>
      <table className="w-full min-w-[1080px] border-collapse text-left text-sm">
        <thead className="border-b border-[#E3DDD2] text-xs uppercase tracking-[0.08em] text-[#53635B]">
          <tr>
            <th className="px-4 py-3 font-semibold">Email</th>
            <th className="px-4 py-3 font-semibold">Trạng thái</th>
            <th className="px-4 py-3 font-semibold">Gói</th>
            <th className="px-4 py-3 font-semibold">Đăng ký</th>
            <th className="px-4 py-3 font-semibold">Mở app</th>
            <th className="px-4 py-3 font-semibold">Hết hạn</th>
            <th className="px-4 py-3 text-right font-semibold">Bữa 30n</th>
            <th className="px-4 py-3 font-semibold">Gợi ý email</th>
          </tr>
        </thead>
        <tbody>
          {isLoading || !items
            ? SKELETON_ROWS.map((row) => (
                <tr key={row} className="border-b border-[#EDE8DE] last:border-b-0">
                  {Array.from({ length: 8 }, (_, cell) => (
                    <td key={cell} className="px-4 py-3">
                      <div className="h-4 animate-pulse rounded-[4px] bg-[#E7E1D6]" />
                    </td>
                  ))}
                </tr>
              ))
            : items.map((user) => {
                const status = STATUS_META[user.crm_status];
                const segment = user.segment === 'none' ? null : SEGMENT_META[user.segment];
                return (
                  <tr key={user.user_id} className="border-b border-[#EDE8DE] last:border-b-0 align-top">
                    <td className="px-4 py-3">
                      <span className="font-medium text-[#1A2820]">{user.email}</span>
                      {user.display_name && <span className="block text-xs text-[#5C6B62]">{user.display_name}</span>}
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone={status.tone} dot>
                        {status.label}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-[#3E4A43]">
                      {user.product_id ? (
                        <>
                          <span className="font-mono text-xs">{user.product_id}</span>
                          <span className="block text-xs text-[#5C6B62]">
                            {user.platform ?? ''} · mua {formatDate(user.purchased_at)}
                            {user.subscription_count > 1 ? ` · ${user.subscription_count} lần` : ''}
                          </span>
                        </>
                      ) : (
                        <span className="text-[#5C6B62]">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-[#5C6B62] tabular-nums">{formatDate(user.created_at)}</td>
                    <td className="px-4 py-3 tabular-nums">
                      {formatDate(user.last_accessed)}
                      <span className="block text-xs text-[#5C6B62]">{relativeDays(user.last_accessed)}</span>
                    </td>
                    <td className="px-4 py-3 tabular-nums">
                      {user.crm_status === 'lifetime' ? 'Không hết hạn' : formatDate(user.expires_at)}
                      {user.crm_status !== 'lifetime' && (
                        <span className="block text-xs text-[#5C6B62]">{relativeDays(user.expires_at)}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">{user.meals_30d ?? '—'}</td>
                    <td className="px-4 py-3">
                      {segment ? <Badge tone={segment.tone}>{segment.label}</Badge> : <span className="text-[#5C6B62]">—</span>}
                    </td>
                  </tr>
                );
              })}
        </tbody>
      </table>
    </section>
  );
}
