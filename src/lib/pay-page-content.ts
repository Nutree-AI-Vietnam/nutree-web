import { formatVnd, PAY_AMOUNTS, type PayPlanId } from './pay-bank';
import type { Locale } from './translations';

export interface PayPlanCopy {
  id: PayPlanId;
  name: string;
  badge: string;
  amount: string;
  period: string;
  perMonth: string;
  cta: string;
  featuresTitle: string;
  features: string[];
  assurances: string[];
}

export interface PayCheckoutCopy {
  title: string;
  back: string;
  amountLabel: string;
  scanHint: string;
  bankLabel: string;
  accountNameLabel: string;
  accountNumberLabel: string;
  contentLabel: string;
  contentValue: string;
  copy: string;
  copied: string;
  afterPay: string;
  planLabel: string;
}

export interface PayActivationCopy {
  emailLabel: string;
  emailPlaceholder: string;
  emailHint: string;
  emailInvalidError: string;
  processingCta: string;
  stepsTitle: string;
  steps: string[];
  perMonthTemplate: (price: string) => string;
  configMissingError: string;
  cancelledError: string;
  genericError: string;
  successBadge: string;
  successTitle: string;
  successSubtitle: string;
  accountLabel: string;
  openAppCta: string;
  copyLink: string;
  copiedLink: string;
  qrHint: string;
  installHint: string;
  onboardingNote: string;
  correlationWarning: string;
  supportPrefix: string;
}

export interface PayPageCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  footnote: string;
  legalNavLabel: string;
  legalPayment: string;
  legalPricing: string;
  legalCancel: string;
  legalUsage: string;
  plan: PayPlanCopy;
  vietqrCta: string;
  vietqrSubtitle: string;
  vietqrFootnote: string;
  checkout: PayCheckoutCopy;
  activation: PayActivationCopy;
}

const yearlyAmount = formatVnd(PAY_AMOUNTS.yearly);
// The yearly price spread over 12 months, shown as a reading aid only.
const yearlyPerMonth = formatVnd(Math.round(PAY_AMOUNTS.yearly / 12));

export const payPageContent: Record<Locale, PayPageCopy> = {
  en: {
    eyebrow: 'Nutree Premium',
    title: 'One plan, a full year of Nutree',
    subtitle: 'Enter your email, complete checkout, and activate Nutree Premium straight inside the app.',
    footnote: 'After activation, you will complete a quick onboarding inside the Nutree app to personalize your targets.',
    legalNavLabel: 'Payment policies',
    legalPayment: 'Payment policy',
    legalPricing: 'Pricing policy',
    legalCancel: 'Cancel & refunds',
    legalUsage: 'Usage policy',
    vietqrCta: 'Pay with VietQR',
    vietqrSubtitle: 'Pay once for 12 months by bank transfer with a VietQR code.',
    vietqrFootnote: 'Transfer the exact amount shown at checkout.',
    checkout: {
      title: 'Bank transfer',
      back: 'Back to plan',
      amountLabel: 'Amount due',
      scanHint: 'Scan the VietQR with your banking app, or copy the account details.',
      bankLabel: 'Bank',
      accountNameLabel: 'Account name',
      accountNumberLabel: 'Account number',
      contentLabel: 'Transfer content',
      contentValue: 'Enter your email here…',
      copy: 'Copy',
      copied: 'Copied',
      afterPay: 'Need help after you transfer? Contact us at',
      planLabel: 'Plan',
    },
    plan: {
      id: 'yearly',
      name: 'Yearly plan',
      badge: '12 months',
      amount: yearlyAmount,
      period: '/ year',
      perMonth: `About ${yearlyPerMonth} per month`,
      cta: 'Continue to payment',
      featuresTitle: 'Everything included',
      features: [
        'Unlimited AI meal scans',
        'Adaptive daily & weekly calorie targets',
        'Personalized meal suggestions & recipes',
      ],
      assurances: [
        'One payment for 12 months',
        'Instant app activation link & QR code',
      ],
    },
    activation: {
      emailLabel: 'Email for Nutree Premium activation',
      emailPlaceholder: 'you@example.com',
      emailHint: 'Use the email you want to sign in with on the Nutree app.',
      emailInvalidError: 'Please enter a valid email address.',
      processingCta: 'Opening checkout...',
      stepsTitle: 'How activation works',
      steps: [
        'Enter your email and complete yearly plan checkout',
        'Open the activation link or scan the QR code on your phone',
        'Finish a quick onboarding in Nutree to personalize your plan',
      ],
      perMonthTemplate: (price) => `About ${price} per month`,
      configMissingError: 'Web checkout is not configured in this environment yet.',
      cancelledError: 'Checkout was closed before payment completed. You can try again anytime.',
      genericError: 'Could not start checkout right now. Please try again in a moment.',
      successBadge: 'Payment confirmed',
      successTitle: 'Activate Nutree Premium in the app',
      successSubtitle: 'Open the activation link on your phone or scan the QR code below to unlock your yearly plan.',
      accountLabel: 'Activation email',
      openAppCta: 'Open Nutree app to activate',
      copyLink: 'Copy activation link',
      copiedLink: 'Copied',
      qrHint: 'On desktop? Scan this QR code with your phone camera.',
      installHint: 'Need the app first? Download Nutree here:',
      onboardingNote:
        'Once activated in the app, you will walk through a quick onboarding so Nutree can calculate your personal nutrition targets.',
      correlationWarning:
        'Your payment succeeded. If activation takes a moment to sync, open the link below or contact support with your email.',
      supportPrefix: 'Need help with activation? Contact',
    },
  },
  vi: {
    eyebrow: 'Nutree Premium',
    title: 'Một gói duy nhất, trọn một năm',
    subtitle: 'Điền email, hoàn tất thanh toán và kích hoạt ngay Nutree Premium trên ứng dụng.',
    footnote: 'Sau khi mở link kích hoạt, bạn sẽ hoàn tất nhanh bước thiết lập mục tiêu ngay trong app Nutree.',
    legalNavLabel: 'Chính sách thanh toán',
    legalPayment: 'Chính sách thanh toán',
    legalPricing: 'Chính sách giá',
    legalCancel: 'Hủy & hoàn tiền',
    legalUsage: 'Chính sách sử dụng',
    vietqrCta: 'Thanh toán qua VietQR',
    vietqrSubtitle: 'Thanh toán một lần cho 12 tháng bằng chuyển khoản qua mã VietQR.',
    vietqrFootnote: 'Chuyển đúng số tiền hiện ở bước thanh toán.',
    checkout: {
      title: 'Chuyển khoản',
      back: 'Quay lại gói',
      amountLabel: 'Số tiền cần chuyển',
      scanHint: 'Quét VietQR bằng app ngân hàng, hoặc sao chép thông tin tài khoản.',
      bankLabel: 'Ngân hàng',
      accountNameLabel: 'Tên tài khoản',
      accountNumberLabel: 'Số tài khoản',
      contentLabel: 'Nội dung chuyển khoản',
      contentValue: 'Điền vào đây email của bạn…',
      copy: 'Sao chép',
      copied: 'Đã sao chép',
      afterPay: 'Cần hỗ trợ sau khi chuyển khoản? Liên hệ',
      planLabel: 'Gói',
    },
    plan: {
      id: 'yearly',
      name: 'Gói năm',
      badge: '12 tháng',
      amount: yearlyAmount,
      period: '/ năm',
      perMonth: `Khoảng ${yearlyPerMonth} mỗi tháng`,
      cta: 'Tiếp tục thanh toán',
      featuresTitle: 'Bao gồm đầy đủ',
      features: [
        'Quét món bằng AI không giới hạn',
        'Mục tiêu calo & macro thích ứng mỗi ngày',
        'Gợi ý bữa ăn & công thức cá nhân hóa',
      ],
      assurances: [
        'Thanh toán một lần cho 12 tháng',
        'Nhận link & mã QR kích hoạt ngay vào app',
      ],
    },
    activation: {
      emailLabel: 'Email kích hoạt Nutree Premium',
      emailPlaceholder: 'ban@email.com',
      emailHint: 'Dùng email bạn muốn đăng nhập trên ứng dụng Nutree.',
      emailInvalidError: 'Vui lòng nhập địa chỉ email hợp lệ.',
      processingCta: 'Đang mở cổng thanh toán...',
      stepsTitle: 'Quy trình kích hoạt nhanh',
      steps: [
        'Nhập email và hoàn tất thanh toán gói năm',
        'Mở link kích hoạt hoặc quét mã QR trên điện thoại',
        'Hoàn tất vài câu hỏi ngắn trong app để Nutree tính mục tiêu riêng cho bạn',
      ],
      perMonthTemplate: (price) => `Khoảng ${price} mỗi tháng`,
      configMissingError: 'Cổng thanh toán web chưa được cấu hình trên môi trường này.',
      cancelledError: 'Bạn đã đóng cửa sổ thanh toán trước khi hoàn tất. Bạn có thể thử lại bất cứ lúc nào.',
      genericError: 'Không thể khởi tạo phiên thanh toán lúc này. Vui lòng thử lại sau giây lát.',
      successBadge: 'Thanh toán thành công',
      successTitle: 'Kích hoạt Nutree Premium trên app',
      successSubtitle: 'Mở link kích hoạt trên điện thoại hoặc quét mã QR bên dưới để nhận gói năm ngay.',
      accountLabel: 'Email kích hoạt',
      openAppCta: 'Mở app Nutree để kích hoạt',
      copyLink: 'Sao chép link kích hoạt',
      copiedLink: 'Đã sao chép',
      qrHint: 'Đang dùng máy tính? Quét mã QR này bằng camera điện thoại.',
      installHint: 'Chưa cài app? Tải Nutree tại đây:',
      onboardingNote:
        'Sau khi kích hoạt vào app, bạn sẽ đi qua vài câu hỏi ngắn để Nutree tính TDEE và thiết lập mục tiêu dinh dưỡng phù hợp với cơ thể của bạn.',
      correlationWarning:
        'Thanh toán đã thành công. Nếu đồng bộ kích hoạt mất thêm vài giây, bạn vẫn có thể mở link bên dưới hoặc liên hệ hỗ trợ.',
      supportPrefix: 'Cần hỗ trợ kích hoạt? Liên hệ',
    },
  },
};
