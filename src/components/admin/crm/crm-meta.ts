import type { BadgeTone } from '@/components/admin/ui/AdminUi';
import type { CrmSegment, CrmSortField, CrmStatus } from '@/types/crm-admin';

export const STATUS_META: Record<CrmStatus, { label: string; tone: BadgeTone; hint: string }> = {
  active: { label: 'Đang có gói', tone: 'green', hint: 'Gói tháng/năm còn hạn, tự gia hạn.' },
  lifetime: { label: 'Trọn đời', tone: 'violet', hint: 'Đã mua gói trọn đời.' },
  cancelling: { label: 'Đã hủy, còn hạn', tone: 'amber', hint: 'Tắt tự gia hạn, còn dùng tới ngày hết hạn.' },
  billing_issue: { label: 'Lỗi thanh toán', tone: 'red', hint: 'Store đang thử trừ tiền lại.' },
  expired: { label: 'Hết hạn', tone: 'neutral', hint: 'Từng trả tiền, nay đã hết quyền.' },
  refunded: { label: 'Đã hoàn tiền', tone: 'neutral', hint: 'Store đã hoàn tiền.' },
  free: { label: 'Chưa mua', tone: 'blue', hint: 'Chưa từng có gói (không tính sandbox).' },
};

export const STATUS_ORDER: CrmStatus[] = ['active', 'lifetime', 'cancelling', 'billing_issue', 'expired', 'refunded', 'free'];

/** Who to email first, and what to say. Order = priority in the view. */
export const SEGMENT_META: Record<
  Exclude<CrmSegment, 'none'>,
  { label: string; who: string; email: string; tone: BadgeTone }
> = {
  fix_billing: {
    label: 'Nhắc cập nhật thanh toán',
    who: 'Gói đang lỗi thanh toán. Store còn thử lại vài ngày rồi cắt quyền.',
    email: 'Thẻ của bạn chưa trừ được tiền — cập nhật trong App Store/Google Play để giữ Premium.',
    tone: 'red',
  },
  save_cancelling: {
    label: 'Giữ chân người vừa hủy',
    who: 'Đã tắt tự gia hạn nhưng còn hạn. Còn cơ hội đổi ý.',
    email: 'Hỏi lý do hủy, nhắc những gì sẽ mất, tặng ưu đãi gia hạn.',
    tone: 'amber',
  },
  winback_recent: {
    label: 'Win-back: mới hết hạn',
    who: 'Hết hạn trong 30 ngày qua.',
    email: 'Ưu đãi quay lại có hạn (mã khuyến mãi), nhắc tiến độ đã đạt.',
    tone: 'amber',
  },
  winback_engaged: {
    label: 'Win-back: vẫn mở app',
    who: 'Hết hạn lâu rồi nhưng vẫn mở app trong 30 ngày.',
    email: 'Họ còn dùng bản miễn phí — giới thiệu tính năng Premium mới.',
    tone: 'green',
  },
  convert_new: {
    label: 'Chuyển đổi người mới',
    who: 'Đăng ký trong 14 ngày, chưa mua.',
    email: 'Chào mừng + hướng dẫn 3 bước đầu, mời dùng thử Premium.',
    tone: 'blue',
  },
  convert_engaged: {
    label: 'Chuyển đổi người dùng tích cực',
    who: 'Chưa mua nhưng mở app trong 30 ngày.',
    email: 'Gợi ý Premium dựa trên thói quen (quét món, kế hoạch tuần).',
    tone: 'blue',
  },
  winback_cold: {
    label: 'Win-back: đã nguội',
    who: 'Hết hạn hơn 30 ngày và không mở app.',
    email: 'Thư nhẹ, ít gửi: có gì mới, ưu đãi sâu.',
    tone: 'neutral',
  },
  reengage_dormant: {
    label: 'Gọi lại người ngủ đông',
    who: 'Chưa mua, hơn 30 ngày không mở app.',
    email: 'Nhắc mục tiêu ban đầu, gửi theo đợt nhỏ để giữ uy tín tên miền.',
    tone: 'neutral',
  },
};

export const SEGMENT_ORDER = Object.keys(SEGMENT_META) as Exclude<CrmSegment, 'none'>[];

export const SORT_OPTIONS: { value: CrmSortField; label: string }[] = [
  { value: 'priority', label: 'Ưu tiên gửi email' },
  { value: 'created_at', label: 'Ngày đăng ký' },
  { value: 'last_accessed', label: 'Mở app gần nhất' },
  { value: 'purchased_at', label: 'Ngày mua' },
  { value: 'expires_at', label: 'Ngày hết hạn' },
  { value: 'meals_30d', label: 'Bữa ăn 30 ngày' },
];
