import type { Locale } from './translations';
import type { LegalPageContent } from './legal-content';
import { LEGAL_COMPANY } from './legal-company';

const dates = {
  en: {
    effectiveDate: LEGAL_COMPANY.effectiveDate,
    updatedDate: '26/12/2026',
    version: '1.1',
  },
  vi: {
    effectiveDate: LEGAL_COMPANY.effectiveDate,
    updatedDate: '26/12/2026',
    version: '1.1',
  },
};

export const paymentPolicyContent: Record<Locale, LegalPageContent> = {
  en: {
    title: 'Payment Policy',
    description:
      'How Nutree purchases work on Apple, Google Play, Paddle, and one-time VietQR, and what this website does not restore.',
    toc: 'Table of Contents',
    backHome: 'Back to Home',
    home: 'Home',
    copyright: 'Nutree. All rights reserved.',
    links: { privacy: 'Privacy Policy', terms: 'Terms of Service' },
    ...dates.en,
    sections: [
      {
        title: 'Scope',
        body: [
          `Nutree is offered through Apple in-app purchase, Google Play in-app purchase, Paddle web checkout, and a one-time VietQR bank transfer. Provider: ${LEGAL_COMPANY.legalNameEn}. Address: ${LEGAL_COMPANY.addressEn}.`,
        ],
      },
      {
        title: 'Payment method',
        body: [
          'Apple in-app purchase: you pay with the payment method on the Apple account. Apple shows the amount before you confirm. A refund within 14 days is supported. Apple decides the refund under its own process.',
          'Google Play in-app purchase: you pay with the payment method on the Google Play account. Google Play shows the amount before you confirm. A refund within 14 days is supported.',
          'Paddle web checkout: Paddle is the merchant of record and shows the amount in its checkout. A refund within 14 days of a web checkout purchase is supported. See the [Paddle Buyer Terms](https://www.paddle.com/legal/buyer-terms) and the [Cancellation & Refund policy](/cancellation). This does not waive a consumer right that applicable law does not allow to be waived.',
          'VietQR: you transfer the one-time amount shown at checkout. It does not renew automatically. A refund within 14 days of a VietQR purchase is supported.',
          `${LEGAL_COMPANY.tradeName} does not store full card numbers on this website.`,
        ],
      },
      {
        title: 'Checkout flow',
        body: [
          'Choose the channel you are using. Apple, Google Play, Paddle, and the VietQR screen each show the amount before you confirm. This page does not publish that amount.',
          'Apple may ask for Face ID, Touch ID, or a password. The amount confirmed on that channel is the amount for that transaction.',
          'Access unlocks after a successful verified transaction.',
        ],
      },
      {
        title: 'Activation and restore',
        body: [
          'A completed purchase is the entitlement for that transaction. This page does not describe a Restore action on the website, and it does not say a Paddle web checkout or a VietQR transfer restores automatically.',
          `If access is missing, check the network and the status in the channel you paid with, then contact [Facebook Messenger](https://m.me/1019820571221637) or ${LEGAL_COMPANY.email} with your receipt.`,
        ],
      },
      {
        title: 'Auto-renewal and cancellation',
        body: [
          'Apple and Google Play plans renew until cancelled in that store. Paddle web checkout renews until cancelled through Paddle. VietQR does not renew automatically.',
          'Deleting the app or a Nutree account does not cancel an Apple, Google Play, or Paddle subscription.',
        ],
      },
      {
        title: 'Failed, duplicate, or unrecognized charges',
        body: [
          'If a charge fails, follow the guidance on the channel you used: Apple, Google Play, or Paddle. A VietQR transfer is one-time; if it does not complete, the checkout can show the amount again. This page does not add a retry deadline.',
          `For a duplicate or unrecognized charge, check the history in the channel that billed you. For an Apple purchase, also check the Apple account and Family Sharing if someone else manages it. Then contact [Facebook Messenger](https://m.me/1019820571221637) or ${LEGAL_COMPANY.email} with the receipt. Do not send a full card number.`,
        ],
      },
      {
        title: 'Contact',
        body: [
          `Payment help: [Facebook Messenger](https://m.me/1019820571221637) or ${LEGAL_COMPANY.email}. See also the [Cancellation & Refund policy](/cancellation).`,
        ],
      },
    ],
  },
  vi: {
    title: 'Chính sách thanh toán',
    description: 'Quy trình thanh toán Nutree qua Apple, Google Play, Paddle và VietQR một lần.',
    toc: 'Mục lục',
    backHome: 'Về trang chủ',
    home: 'Trang chủ',
    copyright: 'Nutree. Bảo lưu mọi quyền.',
    links: { privacy: 'Chính sách bảo mật', terms: 'Điều khoản sử dụng' },
    ...dates.vi,
    sections: [
      {
        title: 'Phạm vi áp dụng',
        body: [
          `Nutree được cung cấp qua mua trong ứng dụng Apple, mua trong ứng dụng Google Play, thanh toán web Paddle, và chuyển khoản VietQR một lần. Đơn vị cung cấp: ${LEGAL_COMPANY.legalName}. Địa chỉ: ${LEGAL_COMPANY.address}.`,
        ],
      },
      {
        title: 'Phương thức thanh toán',
        body: [
          'Mua trong ứng dụng Apple: thanh toán bằng phương thức của Tài khoản Apple. Apple hiển thị số tiền trước khi bạn xác nhận. Nutree hỗ trợ hoàn tiền trong vòng 14 ngày. Apple quyết định việc hoàn tiền theo quy trình riêng của Apple.',
          'Mua trong ứng dụng Google Play: thanh toán bằng phương thức của tài khoản Google Play. Google Play hiển thị số tiền trước khi bạn xác nhận. Nutree hỗ trợ hoàn tiền trong vòng 14 ngày.',
          'Thanh toán web Paddle: Paddle là đơn vị bán hàng (merchant of record) và hiển thị số tiền trong bước thanh toán của Paddle. Nutree hỗ trợ hoàn tiền trong vòng 14 ngày kể từ giao dịch thanh toán web. Xem [Điều khoản người mua của Paddle](https://www.paddle.com/legal/buyer-terms) và [Chính sách hủy & hoàn tiền](/cancellation). Nội dung này không từ bỏ quyền người tiêu dùng mà pháp luật áp dụng không cho phép từ bỏ.',
          'VietQR: bạn chuyển số tiền một lần được hiển thị lúc thanh toán. Giao dịch không tự động gia hạn. Nutree hỗ trợ hoàn tiền trong vòng 14 ngày kể từ giao dịch VietQR.',
          `${LEGAL_COMPANY.tradeName} không lưu toàn bộ số thẻ trên website này.`,
        ],
      },
      {
        title: 'Quy trình thanh toán',
        body: [
          'Chọn kênh bạn đang dùng. Apple, Google Play, Paddle và màn hình VietQR đều hiển thị số tiền trước khi bạn xác nhận. Trang này không niêm yết số tiền đó.',
          'Apple có thể yêu cầu Face ID, Touch ID hoặc mật khẩu. Số tiền bạn xác nhận trên kênh đó là số tiền của giao dịch đó.',
          'Quyền sử dụng được kích hoạt sau khi giao dịch thành công và được xác minh.',
        ],
      },
      {
        title: 'Kích hoạt và khôi phục',
        body: [
          'Giao dịch đã hoàn tất là quyền dùng của giao dịch đó. Trang này không mô tả chức năng Khôi phục trên website, và không nói thanh toán web Paddle hoặc chuyển khoản VietQR tự khôi phục.',
          `Nếu thiếu quyền dùng, kiểm tra kết nối và trạng thái trên kênh đã trả tiền, rồi nhắn [Facebook Messenger](https://m.me/1019820571221637) hoặc gửi biên nhận tới ${LEGAL_COMPANY.email}.`,
        ],
      },
      {
        title: 'Tự động gia hạn và hủy',
        body: [
          'Gói Apple và Google Play gia hạn cho đến khi hủy trong cửa hàng đó. Thanh toán web Paddle gia hạn cho đến khi hủy qua Paddle. VietQR không tự động gia hạn.',
          'Xóa ứng dụng hoặc tài khoản Nutree không hủy gói Apple, Google Play hoặc Paddle.',
        ],
      },
      {
        title: 'Giao dịch thất bại, trùng lặp hoặc không nhận biết',
        body: [
          'Nếu giao dịch thất bại, làm theo hướng dẫn của kênh bạn đã dùng: Apple, Google Play hoặc Paddle. VietQR là chuyển một lần; nếu chưa xong, màn hình thanh toán có thể hiện lại số tiền. Trang này không thêm hạn thử lại.',
          `Với giao dịch trùng hoặc không nhận ra, kiểm tra lịch sử của kênh đã tính tiền. Với giao dịch Apple, cũng kiểm tra Tài khoản Apple và Chia sẻ trong gia đình nếu người khác quản lý tài khoản. Sau đó liên hệ [Facebook Messenger](https://m.me/1019820571221637) hoặc ${LEGAL_COMPANY.email} kèm biên nhận. Không gửi đầy đủ số thẻ.`,
        ],
      },
      {
        title: 'Liên hệ',
        body: [
          `Hỗ trợ thanh toán: [Facebook Messenger](https://m.me/1019820571221637) hoặc ${LEGAL_COMPANY.email}. Xem thêm [Chính sách hủy & hoàn tiền](/cancellation).`,
        ],
      },
    ],
  },
};
