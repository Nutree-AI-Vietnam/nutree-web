import { SEGMENT_META, SEGMENT_ORDER } from '@/components/admin/crm/crm-meta';
import { Badge, Button, Card, CardHeader } from '@/components/admin/ui/AdminUi';
import type { CrmCounts, CrmSegment } from '@/types/crm-admin';

const NUMBER = new Intl.NumberFormat('vi-VN');

interface Props {
  counts: CrmCounts | null;
  isExporting: boolean;
  onShow: (segment: CrmSegment) => void;
  onExport: (segment: CrmSegment) => void;
}

/** The email plan: each segment by priority, what to send, and its list. */
export function CrmSegmentPanel({ counts, isExporting, onShow, onExport }: Props) {
  return (
    <Card>
      <CardHeader
        icon="inbox"
        title="Nên gửi email cho ai"
        description="Xếp theo mức gấp. Luật cố định trong view crm.crm_users: trạng thái gói, ngày hết hạn, ngày đăng ký và lần mở app gần nhất."
      />
      <ol className="divide-y divide-[#EDE8DE]">
        {SEGMENT_ORDER.map((segment, index) => {
          const meta = SEGMENT_META[segment];
          const count = counts?.bySegment[segment];
          return (
            <li key={segment} className="grid gap-3 px-5 py-3 md:grid-cols-[2rem_minmax(0,1fr)_6rem_auto] md:items-center">
              <span className="text-sm text-[#53635B] tabular-nums">{index + 1}</span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={meta.tone}>{meta.label}</Badge>
                  <span className="text-xs text-[#5C6B62]">{meta.who}</span>
                </div>
                <p className="mt-1 text-sm text-[#1A2820]">{meta.email}</p>
              </div>
              {counts ? (
                <span className="text-right text-lg font-medium text-[#1A2820] tabular-nums">{NUMBER.format(count ?? 0)}</span>
              ) : (
                <span className="ml-auto h-5 w-12 animate-pulse rounded-[4px] bg-[#E7E1D6]" />
              )}
              <div className="flex gap-2 md:justify-end">
                <Button size="sm" disabled={!count} onClick={() => onShow(segment)}>
                  Xem
                </Button>
                <Button size="sm" icon="file" disabled={!count || isExporting} onClick={() => onExport(segment)}>
                  CSV
                </Button>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
