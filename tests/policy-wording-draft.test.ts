import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cancellationPolicyContent } from '../src/lib/cancellation-policy-content';
import { complaintsPolicyContent } from '../src/lib/complaints-policy-content';
import { LEGAL_COMPANY } from '../src/lib/legal-company';
import { privacyContent } from '../src/lib/legal-content';
import { paymentPolicyContent } from '../src/lib/payment-policy-content';
import { pricingPolicyContent } from '../src/lib/pricing-policy-content';
import { termsContent } from '../src/lib/terms-content';
import { translations } from '../src/lib/translations';
import { usagePolicyContent } from '../src/lib/usage-policy-content';

const AGE_EN =
  'Nutree is intended for users aged 16 and older. Nutree does not permit users under 16 to create an account or use the App. Under Vietnamese law, a person under 16 is a child.';
const AGE_VI =
  'Nutree dành cho người dùng từ đủ 16 tuổi trở lên. Nutree không cho phép người dưới 16 tuổi tạo tài khoản hoặc sử dụng Ứng dụng. Theo pháp luật Việt Nam, người dưới 16 tuổi là trẻ em.';
const TERMS_AGE_EN =
  'You must be at least 16 years old to use Nutree. Nutree does not permit users under 16 to create an account or use the App.';
const TERMS_AGE_VI =
  'Bạn phải từ đủ 16 tuổi trở lên để sử dụng Nutree. Nutree không cho phép người dưới 16 tuổi tạo tài khoản hoặc sử dụng Ứng dụng.';

test('privacy international section covers regional notices and drops the 12-to-16 consent flow', () => {
  const privacyEn = privacyContent.en.sections.flatMap((section) => section.body ?? []).join('\n');
  const privacyVi = privacyContent.vi.sections.flatMap((section) => section.body ?? []).join('\n');
  const termsEn = termsContent.en.sections.flatMap((section) => section.body ?? []).join('\n');
  const termsVi = termsContent.vi.sections.flatMap((section) => section.body ?? []).join('\n');
  assert.match(privacyEn, /UK GDPR/);
  assert.match(privacyEn, /Standard Contractual Clauses/);
  assert.match(privacyEn, /Singapore PDPA/);
  assert.ok(privacyContent.en.sections.some((section) => section.title === 'United States consumer health data'));
  assert.match(privacyVi, /UK GDPR/);
  assert.match(privacyVi, /Standard Contractual Clauses/);
  assert.match(privacyVi, /PDPA Singapore/);
  assert.ok(privacyContent.vi.sections.some((section) => section.title === 'Dữ liệu sức khỏe người tiêu dùng tại Hoa Kỳ'));
  for (const text of [privacyEn, privacyVi, termsEn, termsVi]) {
    assert.equal(/12 to under 16|12 đến dưới 16|aged 12 and older|từ đủ 12 tuổi/.test(text), false);
  }
});

test('age and parent-consent sentences stay exact', () => {
  const privacyEn = privacyContent.en.sections.flatMap((section) => section.body ?? []).join('\n');
  const privacyVi = privacyContent.vi.sections.flatMap((section) => section.body ?? []).join('\n');
  const termsEn = termsContent.en.sections.flatMap((section) => section.body ?? []).join('\n');
  const termsVi = termsContent.vi.sections.flatMap((section) => section.body ?? []).join('\n');
  assert.ok(privacyEn.includes(AGE_EN));
  assert.ok(privacyVi.includes(AGE_VI));
  assert.ok(termsEn.includes(TERMS_AGE_EN));
  assert.ok(termsVi.includes(TERMS_AGE_VI));
});

test('payment draft names four channels and states the 14-day refund', () => {
  const blob = JSON.stringify({
    cancellation: cancellationPolicyContent,
    payment: paymentPolicyContent,
    terms: termsContent,
  });
  assert.equal(blob.includes('14 calendar days'), false);
  assert.match(blob, /refund within 14 days/);
  assert.match(blob, /hoàn tiền trong vòng 14 ngày/);
  assert.equal(blob.includes('no refunds'), false);
  assert.equal(blob.includes('không hoàn tiền'), false);
  assert.equal(blob.includes('does not publish its own refund promise'), false);
  assert.equal(blob.includes('không công bố cam kết hoàn tiền riêng'), false);
  const urlsInBlob = (blob.match(/https?:\/\/[^\s"']+/g) ?? []).flatMap((rawUrl) => {
    // Markdown links are written ](url). The match keeps the closing ")" and the sentence ".".
    const candidate = rawUrl.endsWith(').') ? rawUrl.slice(0, -2) : rawUrl.endsWith(')') ? rawUrl.slice(0, -1) : rawUrl;
    try {
      return [new URL(candidate)];
    } catch {
      return [];
    }
  });
  assert.ok(
    urlsInBlob.some(
      (url) =>
        url.protocol === 'https:' &&
        url.hostname === 'www.paddle.com' &&
        url.pathname === '/legal/buyer-terms',
    ),
  );
  assert.ok(blob.includes(LEGAL_COMPANY.email));
  assert.ok(blob.includes('https://m.me/1019820571221637'));
  assert.match(blob, /VietQR is a one-time payment and does not renew automatically/);
  assert.match(blob, /VietQR là thanh toán một lần và không tự động gia hạn/);
  assert.match(JSON.stringify(privacyContent), /are estimates/);
  assert.match(JSON.stringify(privacyContent), /là ước tính/);
});

const CHANNELS = ['Apple', 'Google Play', 'Paddle', 'VietQR'];

function sectionText(page: { sections: Array<{ title: string; body?: string[]; table?: string[][] }> }, title: string) {
  const section = page.sections.find((item) => item.title === title);
  assert.ok(section, `missing section ${title}`);
  return [...(section.body ?? []), ...(section.table ?? []).flat()].join('\n');
}

function expectChannels(text: string, label: string) {
  const missing = CHANNELS.filter((name) => !text.includes(name));
  assert.deepEqual(missing, [], `${label} is missing ${missing.join(', ')}`);
}

test('later pricing, payment, usage, and complaint sections name the same four channels', () => {
  const cases: Array<[object, 'en' | 'vi', string]> = [
    [pricingPolicyContent.en, 'en', 'Displayed price and final charge'],
    [pricingPolicyContent.en, 'en', 'Promo codes, referrals, and special offers'],
    [pricingPolicyContent.en, 'en', 'Auto-renewal and price changes'],
    [pricingPolicyContent.en, 'en', 'If a price looks wrong'],
    [pricingPolicyContent.vi, 'vi', 'Giá hiển thị và giá thanh toán cuối cùng'],
    [pricingPolicyContent.vi, 'vi', 'Mã ưu đãi, mã giới thiệu và khuyến mại'],
    [pricingPolicyContent.vi, 'vi', 'Tự động gia hạn và thay đổi giá'],
    [pricingPolicyContent.vi, 'vi', 'Lỗi hiển thị hoặc sai lệch giá'],
    [paymentPolicyContent.en, 'en', 'Failed, duplicate, or unrecognized charges'],
    [paymentPolicyContent.vi, 'vi', 'Giao dịch thất bại, trùng lặp hoặc không nhận biết'],
    [usagePolicyContent.en, 'en', 'Scope'],
    [usagePolicyContent.vi, 'vi', 'Phạm vi áp dụng'],
    [complaintsPolicyContent.en, 'en', 'Information to provide'],
    [complaintsPolicyContent.vi, 'vi', 'Thông tin cần cung cấp'],
  ];
  for (const [page, , title] of cases) {
    expectChannels(sectionText(page as { sections: Array<{ title: string; body?: string[]; table?: string[][] }> }, title), title);
  }
  const usageEn = sectionText(usagePolicyContent.en, 'Scope');
  const usageVi = sectionText(usagePolicyContent.vi, 'Phạm vi áp dụng');
  assert.match(usageEn, /does not say those three channels use a website deeplink/);
  assert.match(usageEn, /one-time yearly VietQR/);
  assert.match(usageEn, /does not say the website sends an activation email/);
  assert.equal(usageEn.includes('does not promise'), false);
  assert.equal(usageEn.includes('sign in with the same store account'), false);
  assert.equal(usageEn.includes('Select Monthly or Yearly'), false);
  assert.match(usageVi, /không nói ba kênh đó dùng deeplink trên website/);
  assert.match(usageVi, /không nói website gửi email kích hoạt/);
  assert.equal(usageVi.includes('không cam kết'), false);
  assert.equal(usageVi.includes('Chọn gói Tháng hoặc gói Năm'), false);
});

test('store refunds, restore, and the privacy processor row stay channel-specific', () => {
  const google = sectionText(cancellationPolicyContent.en, 'Google Play in-app refunds');
  const googleVi = sectionText(cancellationPolicyContent.vi, 'Hoàn tiền trong ứng dụng Google Play');
  assert.match(google, /Within 48 hours of a Google Play charge, you can request a refund in Google Play/);
  assert.match(google, /A refund within 14 days of a Google Play purchase is supported/);
  assert.match(google, /After 48 hours, contact Nutree\. We review each request/);
  assert.equal(google.includes('a refund is not guaranteed'), false);
  assert.match(google, /does not refund a charge already made/);
  assert.equal(google.includes('14 calendar'), false);
  assert.match(googleVi, /Trong 48 giờ kể từ khi Google Play trừ tiền, bạn có thể gửi yêu cầu hoàn tiền trong Google Play/);
  assert.match(googleVi, /Nutree hỗ trợ hoàn tiền trong vòng 14 ngày kể từ giao dịch Google Play/);
  assert.match(googleVi, /Sau 48 giờ, liên hệ Nutree/);
  assert.match(googleVi, /không hoàn lại số tiền đã trừ/);
  for (const page of [cancellationPolicyContent.en, cancellationPolicyContent.vi]) {
    assert.ok(JSON.stringify(page).includes(LEGAL_COMPANY.email));
  }
  const customerCopy = JSON.stringify({
    cancellationPolicyContent,
    complaintsPolicyContent,
    paymentPolicyContent,
    pricingPolicyContent,
    usagePolicyContent,
    translations,
  });
  assert.equal(customerCopy.includes('nutreeaidev@gmail.com'), false);

  const refund = translations.en.faq.sections.flatMap((section) => section.items).find((item) => item.question === 'How do I request a refund?');
  const refundVi = translations.vi.faq.sections.flatMap((section) => section.items).find((item) => item.question === 'Làm sao yêu cầu hoàn tiền?');
  assert.ok(refund && refundVi);
  assert.match(refund.answer, /refund within 14 days/);
  assert.match(refund.answer, /Apple decides the refund under its own process/);
  assert.match(refund.answer, /Within 48 hours of a Google Play charge|within 48 hours of a charge, Google reviews/);
  assert.match(refund.answer, /After 48 hours, contact Nutree/);
  assert.match(refundVi.answer, /hoàn tiền trong vòng 14 ngày/);
  assert.match(refundVi.answer, /Apple quyết định việc hoàn tiền theo quy trình riêng của Apple/);
  assert.match(refundVi.answer, /trong 48 giờ kể từ khi trừ tiền/);
  assert.match(refundVi.answer, /Sau 48 giờ, liên hệ Nutree/);

  const cancel = translations.en.faq.sections.flatMap((section) => section.items).find((item) => item.question === 'How do I cancel my subscription?');
  const cancelVi = translations.vi.faq.sections.flatMap((section) => section.items).find((item) => item.question === 'Làm sao để hủy gói đăng ký?');
  assert.ok(cancel && cancelVi);
  expectChannels(cancel.answer, 'faq cancel');
  expectChannels(cancelVi.answer, 'faq cancel vi');
  assert.match(cancel.answer, /paddle\.net/);
  assert.match(cancel.answer, /no renewal to cancel/);

  const restore = translations.en.faq.sections.flatMap((section) => section.items).find((item) => item.question === 'How do I restore my purchase on a new device?');
  const restoreVi = translations.vi.faq.sections.flatMap((section) => section.items).find((item) => item.question === 'Làm sao khôi phục gói đăng ký trên thiết bị mới?');
  assert.ok(restore && restoreVi);
  assert.match(restore.answer, /Apple or Google Play subscription can be restored/);
  assert.match(restore.answer, /does not say that a Paddle web checkout or a VietQR transfer restores automatically/);
  assert.equal(restore.answer.includes('Your subscription restores automatically.'), false);
  assert.match(restoreVi.answer, /không nói rằng thanh toán web Paddle hoặc chuyển khoản VietQR tự khôi phục/);
  assert.equal(restoreVi.answer.includes('Gói đăng ký sẽ tự động khôi phục.'), false);

  const processor = (privacyContent.en.sections.find((section) => section.title === 'Third-Party Services')?.table ?? []).find((row) => row[0].includes('Paddle'));
  const processorVi = (privacyContent.vi.sections.find((section) => section.title === 'Dịch vụ bên thứ ba')?.table ?? []).find((row) => row[0].includes('Paddle'));
  assert.ok(processor && processorVi);
  assert.match(processor[0], /merchant of record for Nutree web checkout/);
  assert.match(processorVi[0], /đơn vị bán hàng cho thanh toán web Nutree/);
  assert.equal(processor.join(' ').includes('VietQR'), false);
  assert.equal(processorVi.join(' ').includes('VietQR'), false);

  const deletion = translations.en.faq.sections.flatMap((section) => section.items).find((item) => item.question === 'How do I delete my account?');
  assert.match(deletion?.answer ?? '', /nutreeai.com\/delete-account/);
  assert.equal((deletion?.answer ?? '').includes('permanently removed'), false);
});
