import { SITE_CONFIG } from './constants';
import type { HomeLanguage } from './intl-languages';
import { formatVnd, PAY_AMOUNTS } from './pay-bank';
import { ORGANIZATION_ID, organization } from './structured-data';

/** Vietnamese, English, Spanish, Indonesian and Thai. Other locales link to the English page. */
export const AFFILIATE_PATH = {
  vi: '/affiliate',
  en: '/en/affiliate',
  es: '/es/affiliate',
  id: '/id/affiliate',
  th: '/th/affiliate',
} as const;

export type AffiliateLanguage = keyof typeof AFFILIATE_PATH;

export const AFFILIATE_LANGUAGES = ['vi', 'en', 'es', 'id', 'th'] as const;

/** Indonesian and Thai affiliate pages live under the shared `[lang]` routes. */
export const AFFILIATE_INTL_LANGUAGES = ['id', 'th'] as const;

export type AffiliateIntlLanguage = (typeof AFFILIATE_INTL_LANGUAGES)[number];

export const AFFILIATE_ALTERNATES: Record<string, string> = {
  vi: AFFILIATE_PATH.vi,
  en: AFFILIATE_PATH.en,
  es: AFFILIATE_PATH.es,
  id: AFFILIATE_PATH.id,
  th: AFFILIATE_PATH.th,
  'x-default': AFFILIATE_PATH.en,
};

export const AFFILIATE_CONTACT_EMAIL = 'alex.nguyen@nutreeai.com';

export const AFFILIATE_PLATFORMS = [
  'tiktok',
  'youtube',
  'instagram',
  'threads',
  'blog',
  'newsletter',
  'other',
] as const;

export type AffiliatePlatform = (typeof AFFILIATE_PLATFORMS)[number];

export const AFFILIATE_MARKETS = ['vi', 'en', 'es', 'id', 'th', 'other'] as const;

export type AffiliateMarket = (typeof AFFILIATE_MARKETS)[number];

/**
 * Website yearly plan from `PAY_AMOUNTS.yearly` in `src/lib/pay-bank.ts`.
 * Used only for the labelled illustrative commission example on the Vietnamese page.
 */
export const AFFILIATE_EXAMPLE_PLAN_PRICE_VND = PAY_AMOUNTS.yearly;
export const AFFILIATE_COMMISSION_PERCENT = 30;
export const AFFILIATE_EXAMPLE_SUBSCRIBER_COUNT = 10;
export const AFFILIATE_EXAMPLE_HUNDRED_SUBSCRIBER_COUNT = 100;
export const AFFILIATE_EXAMPLE_PLAN_PRICE = formatVnd(AFFILIATE_EXAMPLE_PLAN_PRICE_VND);
export const AFFILIATE_EXAMPLE_ONE_COMMISSION = formatVnd(
  Math.round((AFFILIATE_EXAMPLE_PLAN_PRICE_VND * AFFILIATE_COMMISSION_PERCENT) / 100)
);
export const AFFILIATE_EXAMPLE_TEN_COMMISSION = formatVnd(
  Math.round((AFFILIATE_EXAMPLE_PLAN_PRICE_VND * AFFILIATE_COMMISSION_PERCENT) / 100) *
    AFFILIATE_EXAMPLE_SUBSCRIBER_COUNT
);
export const AFFILIATE_EXAMPLE_HUNDRED_COMMISSION = formatVnd(
  Math.round((AFFILIATE_EXAMPLE_PLAN_PRICE_VND * AFFILIATE_COMMISSION_PERCENT) / 100) *
    AFFILIATE_EXAMPLE_HUNDRED_SUBSCRIBER_COUNT
);

/** Illustrative yearly plan price in USD for the non-Vietnamese affiliate pages. */
export const AFFILIATE_EXAMPLE_PRICE_USD = 29;
export const AFFILIATE_EXAMPLE_ONE_COMMISSION_USD =
  (AFFILIATE_EXAMPLE_PRICE_USD * AFFILIATE_COMMISSION_PERCENT) / 100;
export const AFFILIATE_EXAMPLE_TEN_COMMISSION_USD =
  AFFILIATE_EXAMPLE_ONE_COMMISSION_USD * AFFILIATE_EXAMPLE_SUBSCRIBER_COUNT;
export const AFFILIATE_EXAMPLE_HUNDRED_COMMISSION_USD =
  AFFILIATE_EXAMPLE_ONE_COMMISSION_USD * AFFILIATE_EXAMPLE_HUNDRED_SUBSCRIBER_COUNT;

const AFFILIATE_USD_LOCALE = {
  en: 'en-US',
  es: 'es-ES',
  id: 'id-ID',
  th: 'th-TH',
} as const;

export type AffiliateUsdLanguage = keyof typeof AFFILIATE_USD_LOCALE;

/** USD currency with locale number formatting. Whole dollars omit trailing .00. */
export function formatAffiliateUsd(amount: number, language: AffiliateUsdLanguage): string {
  const hasCents = Math.round(amount * 100) % 100 !== 0;
  return new Intl.NumberFormat(AFFILIATE_USD_LOCALE[language], {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

function usdExample(language: AffiliateUsdLanguage) {
  return {
    price: formatAffiliateUsd(AFFILIATE_EXAMPLE_PRICE_USD, language),
    one: formatAffiliateUsd(AFFILIATE_EXAMPLE_ONE_COMMISSION_USD, language),
    ten: formatAffiliateUsd(AFFILIATE_EXAMPLE_TEN_COMMISSION_USD, language),
    hundred: formatAffiliateUsd(AFFILIATE_EXAMPLE_HUNDRED_COMMISSION_USD, language),
  };
}

const USD_EN = usdExample('en');
const USD_ES = usdExample('es');
const USD_ID = usdExample('id');
const USD_TH = usdExample('th');

export function isAffiliateLanguage(language: string): language is AffiliateLanguage {
  return AFFILIATE_LANGUAGES.some((item) => item === language);
}

export function isAffiliateIntlLanguage(language: string): language is AffiliateIntlLanguage {
  return AFFILIATE_INTL_LANGUAGES.some((item) => item === language);
}

/** Pages exist in Vietnamese, English, Spanish, Indonesian and Thai. Every other language uses English. */
export function affiliatePath(language: HomeLanguage | string): string {
  if (isAffiliateLanguage(language)) return AFFILIATE_PATH[language];
  return AFFILIATE_PATH.en;
}

export function affiliateFromPath(pathname: string | null | undefined): AffiliateLanguage | undefined {
  if (!pathname) return undefined;
  const path = pathname.split('?')[0].split('#')[0].replace(/\/$/, '') || '/';
  for (const language of AFFILIATE_LANGUAGES) {
    if (path === AFFILIATE_PATH[language]) return language;
  }
  return undefined;
}

/** Footer label. Shown only on languages that have their own affiliate page. */
export const AFFILIATE_LINK_LABEL: Record<AffiliateLanguage, string> = {
  vi: 'Đối tác Affiliate',
  en: 'Affiliate',
  es: 'Afiliados',
  id: 'Afiliasi',
  th: 'แอฟฟิลิเอต',
};

export interface AffiliateFaqItem {
  question: string;
  answer: string;
}

export interface AffiliateFormCopy {
  title: string;
  nameLabel: string;
  nameHint: string;
  emailLabel: string;
  platformLabel: string;
  platformPlaceholder: string;
  urlLabel: string;
  urlHint: string;
  noteLabel: string;
  noteHint: string;
  marketLabel: string;
  marketPlaceholder: string;
  submit: string;
  submitting: string;
  required: string;
  invalidEmail: string;
  invalidUrl: string;
  invalidPlatform: string;
  invalidMarket: string;
  submitError: string;
  successTitle: string;
  successBody: string;
  followUp: string;
  platforms: Record<AffiliatePlatform, string>;
  markets: Record<AffiliateMarket, string>;
}

export interface AffiliateCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  pitchTitle: string;
  pitch: string[];
  whoTitle: string;
  who: string;
  whoList: string[];
  howTitle: string;
  how: string[];
  commissionTitle: string;
  commissionSteps: [string, string, string];
  exampleLabel: string;
  exampleLead: string;
  exampleOne: string;
  exampleTen: string;
  exampleHundred: string;
  exampleDisclaimer: string;
  faqTitle: string;
  faq: AffiliateFaqItem[];
  form: AffiliateFormCopy;
  appTitle: string;
  appBody: string;
  appStore: string;
  googlePlay: string;
}

export const AFFILIATE_COPY: Record<AffiliateLanguage, AffiliateCopy> = {
  vi: {
    metaTitle: 'Chương trình Affiliate Nutree | Nutree',
    metaDescription:
      'Hợp tác chỉ hoa hồng Nutree: 30% doanh thu định kỳ (recurring rev-share), không phí cứng. Nhận chia sẻ khi người theo dõi mua gói trả phí qua mã của bạn.',
    h1: 'Chương trình đối tác Affiliate Nutree',
    intro:
      'Nutree mời creator hợp tác theo hình thức chỉ chia hoa hồng, không phí cứng. Bạn không trả phí để tham gia. Khi người theo dõi đăng ký gói trả phí của Nutree qua mã khuyến mãi hoặc liên kết riêng, bạn nhận 30% doanh thu định kỳ (recurring rev-share) trên các đăng ký đó.',
    pitchTitle: 'Hợp tác chỉ hoa hồng',
    pitch: [
      'Không có phí tham gia và không có khoản trả trước. Nutree không thu tiền của creator để vào chương trình. Đây là hợp tác chỉ chia hoa hồng, không phí cứng.',
      'Hoa hồng là 30% doanh thu định kỳ (recurring rev-share) trên gói Nutree trả phí được ghi nhận qua mã khuyến mãi hoặc liên kết giới thiệu riêng của bạn.',
      'Lịch và phương thức chi trả được xác nhận khi onboard. Trang này không nêu ngày chuyển tiền hay mức tối thiểu. Phần cách nhận hoa hồng có ví dụ minh hoạ từ giá gói đã công bố trên website; giá thực tế thay đổi theo cửa hàng, quốc gia và thuế.',
    ],
    whoTitle: 'Dành cho ai',
    who: 'Chương trình dành cho người làm nội dung về dinh dưỡng, tập luyện và sức khỏe hằng ngày, trên kênh của chính họ.',
    whoList: [
      'Creator dinh dưỡng và fitness trên TikTok, YouTube, Instagram hoặc Threads',
      'Huấn luyện viên cá nhân và huấn luyện viên chạy bộ',
      'Người viết blog sức khỏe',
      'YouTuber',
      'Người làm newsletter',
    ],
    howTitle: 'Cách tham gia',
    how: [
      'Gửi đơn đăng ký ở form bên dưới, kèm kênh hoặc website chính của bạn.',
      'Nếu đơn được nhận, bạn nhận mã khuyến mãi và liên kết giới thiệu riêng.',
      'Bạn nhận 30% doanh thu định kỳ (recurring rev-share) trên mỗi người đăng ký gói trả phí được ghi nhận qua mã hoặc liên kết đó.',
    ],
    commissionTitle: 'Cách bạn nhận hoa hồng',
    commissionSteps: [
      'Người theo dõi đăng ký gói trả phí bằng mã hoặc liên kết của creator.',
      'Nutree ghi nhận đăng ký đó cho creator.',
      'Creator nhận 30% mỗi lần gia hạn, trong suốt thời gian người đó còn duy trì gói.',
    ],
    exampleLabel: 'Ví dụ minh hoạ',
    exampleLead: `Gói năm trên website Nutree đang niêm yết ${AFFILIATE_EXAMPLE_PLAN_PRICE} một kỳ gia hạn. Đây là giá lấy từ bảng giá thanh toán trên website, không phải mức thu nhập cam kết.`,
    exampleOne: `30% × ${AFFILIATE_EXAMPLE_PLAN_PRICE} = ${AFFILIATE_EXAMPLE_ONE_COMMISSION} cho mỗi lần gia hạn của một người đăng ký.`,
    exampleTen: `10 người đăng ký × 30% × ${AFFILIATE_EXAMPLE_PLAN_PRICE} = ${AFFILIATE_EXAMPLE_TEN_COMMISSION} cho mỗi kỳ gia hạn năm, nếu cả 10 người đều gia hạn.`,
    exampleHundred: `100 người đăng ký × 30% × ${AFFILIATE_EXAMPLE_PLAN_PRICE} = ${AFFILIATE_EXAMPLE_HUNDRED_COMMISSION} cho mỗi kỳ gia hạn năm, nếu cả 100 người đều gia hạn.`,
    exampleDisclaimer:
      'Giá thực tế thay đổi theo cửa hàng ứng dụng, quốc gia và thuế. Điều khoản cuối cùng được xác nhận khi onboard.',
    faqTitle: 'Câu hỏi thường gặp',
    faq: [
      {
        question: 'Có phải trả phí để tham gia không?',
        answer:
          'Không. Đây là hợp tác chỉ chia hoa hồng, không phí cứng: không phí tham gia, không khoản trả trước. Bạn nhận 30% doanh thu định kỳ (recurring rev-share) khi có đăng ký gói trả phí được ghi nhận cho bạn.',
      },
      {
        question: 'Mức hoa hồng là bao nhiêu?',
        answer:
          'Creator nhận 30% doanh thu định kỳ (recurring rev-share) trên các gói Nutree trả phí được ghi nhận qua mã khuyến mãi hoặc liên kết giới thiệu riêng. Đây là hợp tác chỉ chia hoa hồng, không phí cứng. Lịch và phương thức chi trả được xác nhận khi onboard.',
      },
      {
        question: 'Có yêu cầu số người theo dõi tối thiểu không?',
        answer:
          'Không. Trang này không đặt mức follower tối thiểu. Đơn được xem theo kênh, nội dung và thị trường bạn gửi.',
      },
      {
        question: 'Việc theo dõi giới thiệu hoạt động thế nào?',
        answer:
          'Sau khi onboard, bạn nhận mã khuyến mãi và liên kết giới thiệu riêng. Đăng ký gói trả phí đi qua mã hoặc liên kết đó được ghi nhận cho bạn. Trang này không mô tả cookie hay cửa sổ thời gian cụ thể.',
      },
      {
        question: 'Khi giới thiệu Nutree có cần nói rõ quan hệ đối tác không?',
        answer:
          'Có. Khi nhắc tới Nutree, hãy nói rõ bạn có thể nhận hoa hồng nếu người xem đăng ký qua mã hoặc liên kết của bạn. Người xem cần biết đó là giới thiệu có hoa hồng.',
      },
      {
        question: 'Khi nào nhận hoa hồng?',
        answer:
          'Lịch và phương thức chi trả được xác nhận khi onboard. Trang này không nêu ngày chuyển tiền hay mức tối thiểu. Ví dụ ở phần cách nhận hoa hồng chỉ để minh hoạ từ giá gói đã công bố.',
      },
    ],
    form: {
      title: 'Gửi đơn đăng ký',
      nameLabel: 'Họ tên hoặc tên creator',
      nameHint: 'Tên bạn dùng trên kênh cũng được.',
      emailLabel: 'Email',
      platformLabel: 'Nền tảng chính',
      platformPlaceholder: 'Chọn nền tảng',
      urlLabel: 'URL kênh hoặc website',
      urlHint: 'Bắt đầu bằng https:// hoặc http://',
      noteLabel: 'Quy mô khán giả, chủ đề hoặc ghi chú ngắn',
      noteHint: 'Không bắt buộc.',
      marketLabel: 'Ngôn ngữ hoặc thị trường',
      marketPlaceholder: 'Chọn ngôn ngữ hoặc thị trường',
      submit: 'Gửi đơn',
      submitting: 'Đang gửi…',
      required: 'Vui lòng điền mục này.',
      invalidEmail: 'Nhập email hợp lệ.',
      invalidUrl: 'Nhập URL bắt đầu bằng http:// hoặc https://.',
      invalidPlatform: 'Chọn nền tảng chính.',
      invalidMarket: 'Chọn ngôn ngữ hoặc thị trường.',
      submitError: 'Chưa gửi được đơn. Thử lại, hoặc gửi email trực tiếp.',
      successTitle: 'Đã nhận đơn đăng ký',
      successBody:
        'Cảm ơn bạn. Đội ngũ Nutree sẽ xem đơn. Nếu muốn hỏi thêm, bạn có thể gửi email trực tiếp.',
      followUp: 'Gửi email tới',
      platforms: {
        tiktok: 'TikTok',
        youtube: 'YouTube',
        instagram: 'Instagram',
        threads: 'Threads',
        blog: 'Blog',
        newsletter: 'Newsletter',
        other: 'Khác',
      },
      markets: {
        vi: 'Tiếng Việt',
        en: 'Tiếng Anh',
        es: 'Tiếng Tây Ban Nha',
        id: 'Tiếng Indonesia',
        th: 'Tiếng Thái',
        other: 'Khác',
      },
    },
    appTitle: 'Ứng dụng Nutree',
    appBody:
      'Nutree là ứng dụng trên điện thoại. Người theo dõi tải từ cửa hàng ứng dụng; gói trả phí được bán trong ứng dụng hoặc qua các kênh đã công bố trên website.',
    appStore: 'App Store',
    googlePlay: 'Google Play',
  },
  en: {
    metaTitle: 'Nutree Creator Affiliate Program | Nutree',
    metaDescription:
      'Commission-only Nutree creator partnership: 30% recurring revenue share, no upfront fee. Earn when followers buy a paid Nutree subscription.',
    h1: 'Nutree Creator Affiliate Program',
    intro:
      'Nutree invites creators into a commission-only partnership. There is no fee to apply and no upfront cash fee. When a follower starts a paid Nutree subscription through your promo code or referral link, you earn a 30% recurring revenue share on that subscription.',
    pitchTitle: 'Commission-only partnership',
    pitch: [
      'There is no joining fee and no upfront cash fee. Nutree does not charge creators to take part. This is a commission-only partnership.',
      'Commission is a 30% recurring revenue share on paid Nutree subscriptions attributed to your unique promo code or referral link.',
      'The payout schedule and method are confirmed upon onboarding. This page does not state a transfer day or a minimum balance. The commission section includes an illustrative example from a published website plan price; actual prices vary by store, country, and taxes.',
    ],
    whoTitle: 'Who it is for',
    who: 'The program is for people who already publish about nutrition, training, and everyday health on their own channels.',
    whoList: [
      'Nutrition and fitness creators on TikTok, YouTube, Instagram, or Threads',
      'Personal trainers and running coaches',
      'Health bloggers',
      'YouTubers',
      'Newsletter writers',
    ],
    howTitle: 'How it works',
    how: [
      'Apply with the form below, including your main channel or website.',
      'If the application is accepted, you receive your own promo code and referral link.',
      'You earn a 30% recurring revenue share on each paid subscriber attributed to that code or link.',
    ],
    commissionTitle: 'How you earn',
    commissionSteps: [
      'A follower subscribes with the creator’s code or link.',
      'Nutree attributes the subscription to the creator.',
      'The creator earns 30% of every renewal payment for as long as that subscriber stays subscribed.',
    ],
    exampleLabel: 'Illustrative example',
    exampleLead: `This illustrative example uses a yearly plan price of ${USD_EN.price} (USD). It is not a promised income.`,
    exampleOne: `30% × ${USD_EN.price} = ${USD_EN.one} for each yearly renewal of one subscriber.`,
    exampleTen: `10 subscribers × 30% × ${USD_EN.price} = ${USD_EN.ten} per year, if all 10 renew.`,
    exampleHundred: `100 subscribers × 30% × ${USD_EN.price} = ${USD_EN.hundred} per year, if all 100 renew.`,
    exampleDisclaimer:
      'Actual subscription prices differ by country and app store, including App Store and Google Play local pricing and taxes. Commission is 30% of what the subscriber actually pays. Final terms are confirmed at onboarding.',
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        question: 'Is there a fee to join?',
        answer:
          'No. This is a commission-only partnership: no joining fee and no upfront cash fee. You earn a 30% recurring revenue share when a paid subscription is attributed to you.',
      },
      {
        question: 'What is the commission rate?',
        answer:
          'Creators earn a 30% recurring revenue share on paid Nutree subscriptions attributed through their unique promo code or referral link. The partnership is commission-only, with no upfront cash fee. Payout schedule and method are confirmed upon onboarding.',
      },
      {
        question: 'Is there a minimum follower count?',
        answer:
          'No. This page does not set a minimum audience size. Applications are reviewed from the channel, the subject, and the market you submit.',
      },
      {
        question: 'How does referral tracking work?',
        answer:
          'After onboarding you receive a unique promo code and referral link. Paid subscriptions that come through that code or link are attributed to you. This page does not describe cookies or a specific attribution window.',
      },
      {
        question: 'Do I need to disclose the partnership?',
        answer:
          'Yes. When you mention Nutree, say clearly that you may earn a commission if someone subscribes through your code or link. Readers should know it is a paid referral.',
      },
      {
        question: 'When are commissions paid?',
        answer:
          'Payout schedule and method are confirmed upon onboarding. This page does not state a transfer day or a minimum balance. The example in the commission section is illustrative and uses a published plan price.',
      },
    ],
    form: {
      title: 'Apply',
      nameLabel: 'Full name or creator handle',
      nameHint: 'The name you use on your channel is fine.',
      emailLabel: 'Email',
      platformLabel: 'Primary platform',
      platformPlaceholder: 'Choose a platform',
      urlLabel: 'Channel or website URL',
      urlHint: 'Must start with https:// or http://',
      noteLabel: 'Audience size, niche, or a short note',
      noteHint: 'Optional.',
      marketLabel: 'Language or market',
      marketPlaceholder: 'Choose a language or market',
      submit: 'Submit application',
      submitting: 'Sending…',
      required: 'Please fill in this field.',
      invalidEmail: 'Enter a valid email address.',
      invalidUrl: 'Enter a URL that starts with http:// or https://.',
      invalidPlatform: 'Choose your primary platform.',
      invalidMarket: 'Choose a language or market.',
      submitError: 'The application could not be sent. Try again, or email us directly.',
      successTitle: 'Application received',
      successBody:
        'Thank you. The Nutree team will review the application. If you want to follow up, you can email us directly.',
      followUp: 'Email',
      platforms: {
        tiktok: 'TikTok',
        youtube: 'YouTube',
        instagram: 'Instagram',
        threads: 'Threads',
        blog: 'Blog',
        newsletter: 'Newsletter',
        other: 'Other',
      },
      markets: {
        vi: 'Vietnamese',
        en: 'English',
        es: 'Spanish',
        id: 'Indonesian',
        th: 'Thai',
        other: 'Other',
      },
    },
    appTitle: 'The Nutree app',
    appBody:
      'Nutree is a phone app. Followers download it from the app stores; paid plans are sold in the app or through the channels already published on this site.',
    appStore: 'App Store',
    googlePlay: 'Google Play',
  },
  es: {
    metaTitle: 'Programa de afiliados Nutree | Nutree',
    metaDescription:
      'Afiliados Nutree solo a comisión: 30% de comisión recurrente, sin pago fijo. Recibe ingresos cuando tus seguidores pagan una suscripción.',
    h1: 'Programa de afiliados para creadores de Nutree',
    intro:
      'Nutree invita a creadores a una colaboración solo a comisión, sin pago fijo. No hay cuota para solicitar plaza ni pago por adelantado. Cuando un seguidor contrata una suscripción de pago de Nutree con tu código o enlace, recibes un 30% de comisión recurrente (30% de ingresos recurrentes) sobre esas suscripciones.',
    pitchTitle: 'Colaboración solo a comisión',
    pitch: [
      'No hay cuota de alta ni pago en efectivo por adelantado. Nutree no cobra a los creadores por participar. Es una colaboración solo a comisión, sin pago fijo.',
      'La comisión es un 30% de comisión recurrente (30% de ingresos recurrentes) de las suscripciones de pago de Nutree atribuidas a tu código promocional o enlace de referido.',
      'El calendario y el método de pago se confirman al incorporarte. Esta página no indica un día de transferencia ni un saldo mínimo. La sección de comisión incluye un ejemplo ilustrativo con un precio de plan publicado en el sitio; los precios reales varían según la tienda, el país y los impuestos.',
    ],
    whoTitle: 'Para quién es',
    who: 'El programa es para quienes ya publican sobre nutrición, entrenamiento y salud cotidiana en sus propios canales.',
    whoList: [
      'Creadores de nutrición y fitness en TikTok, YouTube, Instagram o Threads',
      'Entrenadores personales y entrenadores de running',
      'Blogs de salud',
      'YouTubers',
      'Autores de newsletters',
    ],
    howTitle: 'Cómo funciona',
    how: [
      'Envía la solicitud con el formulario de abajo, con tu canal o sitio principal.',
      'Si la solicitud se acepta, recibes tu código promocional y tu enlace de referido.',
      'Cobras un 30% de comisión recurrente por cada suscriptor de pago atribuido a ese código o enlace.',
    ],
    commissionTitle: 'Cómo ganas',
    commissionSteps: [
      'Un seguidor se suscribe con el código o el enlace del creador.',
      'Nutree atribuye esa suscripción al creador.',
      'El creador recibe el 30% de cada renovación mientras esa persona siga suscrita.',
    ],
    exampleLabel: 'Ejemplo ilustrativo',
    exampleLead: `Este ejemplo ilustrativo usa un precio de plan anual de ${USD_ES.price} (USD). No es un ingreso prometido.`,
    exampleOne: `30% × ${USD_ES.price} = ${USD_ES.one} por cada renovación anual de un suscriptor.`,
    exampleTen: `10 suscriptores × 30% × ${USD_ES.price} = ${USD_ES.ten} al año, si los 10 renuevan.`,
    exampleHundred: `100 suscriptores × 30% × ${USD_ES.price} = ${USD_ES.hundred} al año, si los 100 renuevan.`,
    exampleDisclaimer:
      'Los precios reales de la suscripción cambian según el país y la tienda de aplicaciones, incluidos los precios locales de App Store y Google Play y los impuestos. La comisión es el 30% de lo que realmente paga el suscriptor. Las condiciones finales se confirman al incorporarte.',
    faqTitle: 'Preguntas frecuentes',
    faq: [
      {
        question: '¿Hay que pagar para participar?',
        answer:
          'No. Es una colaboración solo a comisión, sin pago fijo: sin cuota de alta y sin pago por adelantado. Recibes un 30% de comisión recurrente cuando una suscripción de pago se atribuye a ti.',
      },
      {
        question: '¿Cuál es el porcentaje de comisión?',
        answer:
          'Los creadores reciben un 30% de comisión recurrente (30% de ingresos recurrentes) sobre las suscripciones de pago de Nutree atribuidas a su código promocional o enlace de referido. Es una colaboración solo a comisión, sin pago fijo. El calendario y el método de pago se confirman al incorporarte.',
      },
      {
        question: '¿Hay un mínimo de seguidores?',
        answer:
          'No. Esta página no fija un mínimo de audiencia. Las solicitudes se revisan según el canal, el tema y el mercado que envías.',
      },
      {
        question: '¿Cómo funciona el seguimiento de referidos?',
        answer:
          'Tras la incorporación recibes un código promocional y un enlace de referido propios. Las suscripciones de pago que llegan por ese código o enlace se atribuyen a ti. Esta página no describe cookies ni una ventana de atribución concreta.',
      },
      {
        question: '¿Debo indicar la colaboración?',
        answer:
          'Sí. Cuando menciones Nutree, di con claridad que puedes recibir una comisión si alguien se suscribe con tu código o enlace. Quien lee debe saber que es una recomendación con comisión.',
      },
      {
        question: '¿Cuándo se pagan las comisiones?',
        answer:
          'El calendario y el método de pago se confirman al incorporarte. Esta página no indica un día de transferencia ni un saldo mínimo. El ejemplo de la sección de comisión es ilustrativo y usa un precio de plan publicado.',
      },
    ],
    form: {
      title: 'Enviar solicitud',
      nameLabel: 'Nombre completo o nombre de creador',
      nameHint: 'Vale el nombre que usas en tu canal.',
      emailLabel: 'Correo electrónico',
      platformLabel: 'Plataforma principal',
      platformPlaceholder: 'Elige una plataforma',
      urlLabel: 'URL del canal o del sitio',
      urlHint: 'Debe empezar por https:// o http://',
      noteLabel: 'Tamaño de audiencia, temática o una nota breve',
      noteHint: 'Opcional.',
      marketLabel: 'Idioma o mercado',
      marketPlaceholder: 'Elige un idioma o mercado',
      submit: 'Enviar solicitud',
      submitting: 'Enviando…',
      required: 'Completa este campo.',
      invalidEmail: 'Introduce un correo válido.',
      invalidUrl: 'Introduce una URL que empiece por http:// o https://.',
      invalidPlatform: 'Elige tu plataforma principal.',
      invalidMarket: 'Elige un idioma o mercado.',
      submitError: 'No se pudo enviar la solicitud. Inténtalo de nuevo o escríbenos por correo.',
      successTitle: 'Solicitud recibida',
      successBody:
        'Gracias. El equipo de Nutree revisará la solicitud. Si quieres seguir el contacto, puedes escribirnos directamente.',
      followUp: 'Escribir a',
      platforms: {
        tiktok: 'TikTok',
        youtube: 'YouTube',
        instagram: 'Instagram',
        threads: 'Threads',
        blog: 'Blog',
        newsletter: 'Newsletter',
        other: 'Otra',
      },
      markets: {
        vi: 'Vietnamita',
        en: 'Inglés',
        es: 'Español',
        id: 'Indonesio',
        th: 'Tailandés',
        other: 'Otro',
      },
    },
    appTitle: 'La app Nutree',
    appBody:
      'Nutree es una app para el teléfono. Tus seguidores la descargan en las tiendas; los planes de pago se venden en la app o por los canales ya publicados en este sitio.',
    appStore: 'App Store',
    googlePlay: 'Google Play',
  },
  id: {
    metaTitle: 'Program Afiliasi Kreator Nutree | Nutree',
    metaDescription:
      'Kemitraan kreator Nutree hanya komisi: bagi hasil 30% berulang, tanpa biaya di muka. Dapat komisi saat pengikut membeli langganan Nutree.',
    h1: 'Program Afiliasi Kreator Nutree',
    intro:
      'Nutree mengajak kreator bergabung dalam kemitraan hanya komisi. Tidak ada biaya untuk mendaftar dan tidak ada biaya tunai di muka. Saat pengikut memulai langganan Nutree berbayar lewat kode promo atau tautan rujukan Anda, Anda mendapat bagi hasil 30% berulang dari langganan itu.',
    pitchTitle: 'Kemitraan hanya komisi',
    pitch: [
      'Tidak ada biaya pendaftaran dan tidak ada biaya tunai di muka. Nutree tidak menagih kreator untuk ikut serta. Ini kemitraan hanya komisi.',
      'Komisinya adalah bagi hasil 30% berulang dari langganan Nutree berbayar yang tercatat lewat kode promo atau tautan rujukan khusus Anda.',
      'Jadwal dan cara pencairan dikonfirmasi saat onboarding. Halaman ini tidak menyebut hari transfer atau saldo minimum. Bagian cara mendapat komisi memuat contoh ilustratif dari harga paket yang sudah dipublikasikan di situs; harga aktual berbeda menurut toko aplikasi, negara, dan pajak.',
    ],
    whoTitle: 'Untuk siapa program ini',
    who: 'Program ini untuk orang yang sudah membuat konten tentang gizi, latihan, dan kesehatan sehari-hari di kanal mereka sendiri.',
    whoList: [
      'Kreator gizi dan kebugaran di TikTok, YouTube, Instagram, atau Threads',
      'Pelatih pribadi dan pelatih lari',
      'Penulis blog kesehatan',
      'YouTuber',
      'Penulis newsletter',
    ],
    howTitle: 'Cara kerjanya',
    how: [
      'Kirim pendaftaran lewat formulir di bawah, termasuk kanal atau situs utama Anda.',
      'Jika pendaftaran diterima, Anda mendapat kode promo dan tautan rujukan sendiri.',
      'Anda mendapat bagi hasil 30% berulang untuk setiap pelanggan berbayar yang tercatat lewat kode atau tautan itu.',
    ],
    commissionTitle: 'Cara Anda mendapat komisi',
    commissionSteps: [
      'Pengikut berlangganan memakai kode atau tautan kreator.',
      'Nutree mencatat langganan itu untuk kreator.',
      'Kreator mendapat 30% dari setiap pembayaran perpanjangan selama pelanggan itu tetap berlangganan.',
    ],
    exampleLabel: 'Contoh ilustratif',
    exampleLead: `Contoh ilustratif ini memakai harga paket tahunan ${USD_ID.price} (USD). Ini bukan janji penghasilan.`,
    exampleOne: `30% × ${USD_ID.price} = ${USD_ID.one} untuk setiap perpanjangan tahunan satu pelanggan.`,
    exampleTen: `10 pelanggan × 30% × ${USD_ID.price} = ${USD_ID.ten} per tahun, jika ke-10 pelanggan itu memperpanjang.`,
    exampleHundred: `100 pelanggan × 30% × ${USD_ID.price} = ${USD_ID.hundred} per tahun, jika ke-100 pelanggan itu memperpanjang.`,
    exampleDisclaimer:
      'Harga langganan aktual berbeda menurut negara dan toko aplikasi, termasuk harga lokal App Store dan Google Play serta pajak. Komisi adalah 30% dari jumlah yang benar-benar dibayar pelanggan. Ketentuan akhir dikonfirmasi saat onboarding.',
    faqTitle: 'Pertanyaan yang sering diajukan',
    faq: [
      {
        question: 'Apakah ada biaya untuk bergabung?',
        answer:
          'Tidak. Ini kemitraan hanya komisi: tanpa biaya pendaftaran dan tanpa biaya tunai di muka. Anda mendapat bagi hasil 30% berulang saat langganan berbayar tercatat atas nama Anda.',
      },
      {
        question: 'Berapa besar komisinya?',
        answer:
          'Kreator mendapat bagi hasil 30% berulang dari langganan Nutree berbayar yang tercatat lewat kode promo atau tautan rujukan khusus. Kemitraannya hanya komisi, tanpa biaya tunai di muka. Jadwal dan cara pencairan dikonfirmasi saat onboarding.',
      },
      {
        question: 'Apakah ada jumlah pengikut minimum?',
        answer:
          'Tidak. Halaman ini tidak menetapkan ukuran audiens minimum. Pendaftaran ditinjau dari kanal, topik, dan pasar yang Anda kirim.',
      },
      {
        question: 'Bagaimana pelacakan rujukan bekerja?',
        answer:
          'Setelah onboarding Anda mendapat kode promo dan tautan rujukan sendiri. Langganan berbayar yang masuk lewat kode atau tautan itu tercatat untuk Anda. Halaman ini tidak menjelaskan cookie atau jangka waktu atribusi tertentu.',
      },
      {
        question: 'Apakah saya perlu mengungkapkan kemitraan ini?',
        answer:
          'Ya. Saat menyebut Nutree, katakan dengan jelas bahwa Anda bisa mendapat komisi jika seseorang berlangganan lewat kode atau tautan Anda. Pembaca perlu tahu bahwa itu rujukan berbayar.',
      },
      {
        question: 'Kapan komisi dibayarkan?',
        answer:
          'Jadwal dan cara pencairan dikonfirmasi saat onboarding. Halaman ini tidak menyebut hari transfer atau saldo minimum. Contoh di bagian komisi hanya ilustrasi dari harga paket yang sudah dipublikasikan.',
      },
    ],
    form: {
      title: 'Kirim pendaftaran',
      nameLabel: 'Nama lengkap atau nama kreator',
      nameHint: 'Nama yang Anda pakai di kanal juga bisa.',
      emailLabel: 'Email',
      platformLabel: 'Platform utama',
      platformPlaceholder: 'Pilih platform',
      urlLabel: 'URL kanal atau situs',
      urlHint: 'Harus diawali https:// atau http://',
      noteLabel: 'Ukuran audiens, niche, atau catatan singkat',
      noteHint: 'Opsional.',
      marketLabel: 'Bahasa atau pasar',
      marketPlaceholder: 'Pilih bahasa atau pasar',
      submit: 'Kirim pendaftaran',
      submitting: 'Mengirim…',
      required: 'Harap isi kolom ini.',
      invalidEmail: 'Masukkan alamat email yang valid.',
      invalidUrl: 'Masukkan URL yang diawali http:// atau https://.',
      invalidPlatform: 'Pilih platform utama Anda.',
      invalidMarket: 'Pilih bahasa atau pasar.',
      submitError: 'Pendaftaran belum terkirim. Coba lagi, atau kirim email langsung.',
      successTitle: 'Pendaftaran sudah diterima',
      successBody:
        'Terima kasih. Tim Nutree akan meninjau pendaftaran ini. Jika ingin menindaklanjuti, Anda bisa mengirim email langsung.',
      followUp: 'Kirim email ke',
      platforms: {
        tiktok: 'TikTok',
        youtube: 'YouTube',
        instagram: 'Instagram',
        threads: 'Threads',
        blog: 'Blog',
        newsletter: 'Newsletter',
        other: 'Lainnya',
      },
      markets: {
        vi: 'Bahasa Vietnam',
        en: 'Bahasa Inggris',
        es: 'Bahasa Spanyol',
        id: 'Bahasa Indonesia',
        th: 'Bahasa Thai',
        other: 'Lainnya',
      },
    },
    appTitle: 'Aplikasi Nutree',
    appBody:
      'Nutree adalah aplikasi ponsel. Pengikut mengunduhnya dari toko aplikasi; paket berbayar dijual di dalam aplikasi atau lewat kanal yang sudah dipublikasikan di situs ini.',
    appStore: 'App Store',
    googlePlay: 'Google Play',
  },
  th: {
    metaTitle: 'โปรแกรมแอฟฟิลิเอตครีเอเตอร์ Nutree | Nutree',
    metaDescription:
      'พันธมิตรครีเอเตอร์ Nutree แบบค่าคอมมิชชันอย่างเดียว ส่วนแบ่งรายได้ต่อเนื่อง 30% ไม่มีค่าธรรมเนียมล่วงหน้า ได้ค่าคอมเมื่อผู้ติดตามสมัครแพ็กเกจแบบชำระเงิน',
    h1: 'โปรแกรมแอฟฟิลิเอตสำหรับครีเอเตอร์ Nutree',
    intro:
      'Nutree ชวนครีเอเตอร์ร่วมงานแบบรับเฉพาะค่าคอมมิชชัน ไม่มีค่าสมัครและไม่มีเงินสดจ่ายล่วงหน้า เมื่อผู้ติดตามเริ่มสมัครแพ็กเกจ Nutree แบบชำระเงินผ่านรหัสโปรโมชันหรือลิงก์แนะนำของคุณ คุณจะได้รับส่วนแบ่งรายได้ต่อเนื่อง 30% จากแพ็กเกจนั้น',
    pitchTitle: 'ร่วมงานแบบค่าคอมมิชชันอย่างเดียว',
    pitch: [
      'ไม่มีค่าเข้าร่วมและไม่มีเงินสดจ่ายล่วงหน้า Nutree ไม่เก็บเงินครีเอเตอร์เพื่อเข้าร่วมโปรแกรม นี่คือการร่วมงานแบบค่าคอมมิชชันอย่างเดียว',
      'ค่าคอมมิชชันคือส่วนแบ่งรายได้ต่อเนื่อง 30% จากแพ็กเกจ Nutree แบบชำระเงินที่ถูกบันทึกผ่านรหัสโปรโมชันหรือลิงก์แนะนำเฉพาะของคุณ',
      'รอบและวิธีจ่ายเงินจะยืนยันตอนเริ่มงาน หน้านี้ไม่ระบุวันโอนหรือยอดขั้นต่ำ ส่วนวิธีได้รับค่าคอมมิชชันมีตัวอย่างประกอบจากราคาแพ็กเกจที่เผยแพร่บนเว็บไซต์ ราคาจริงต่างกันตามสโตร์ ประเทศ และภาษี',
    ],
    whoTitle: 'เหมาะกับใคร',
    who: 'โปรแกรมนี้สำหรับคนที่เผยแพร่เนื้อหาเรื่องโภชนาการ การออกกำลังกาย และสุขภาพในชีวิตประจำวันบนช่องของตนเองอยู่แล้ว',
    whoList: [
      'ครีเอเตอร์ด้านโภชนาการและฟิตเนสบน TikTok, YouTube, Instagram หรือ Threads',
      'เทรนเนอร์ส่วนตัวและโค้ชวิ่ง',
      'บล็อกเกอร์สุขภาพ',
      'ยูทูบเบอร์',
      'ผู้เขียนจดหมายข่าว',
    ],
    howTitle: 'ขั้นตอนการเข้าร่วม',
    how: [
      'ส่งใบสมัครผ่านแบบฟอร์มด้านล่าง พร้อมช่องหรือเว็บไซต์หลักของคุณ',
      'หากใบสมัครได้รับการตอบรับ คุณจะได้รับรหัสโปรโมชันและลิงก์แนะนำของตนเอง',
      'คุณได้รับส่วนแบ่งรายได้ต่อเนื่อง 30% จากผู้สมัครแบบชำระเงินแต่ละคนที่ถูกบันทึกผ่านรหัสหรือลิงก์นั้น',
    ],
    commissionTitle: 'คุณได้รับค่าคอมมิชชันอย่างไร',
    commissionSteps: [
      'ผู้ติดตามสมัครแพ็กเกจด้วยรหัสหรือลิงก์ของครีเอเตอร์',
      'Nutree บันทึกการสมัครนั้นให้ครีเอเตอร์',
      'ครีเอเตอร์ได้รับ 30% ของทุกการต่ออายุ ตราบใดที่ผู้สมัครรายนั้นยังคงสมัครอยู่',
    ],
    exampleLabel: 'ตัวอย่างประกอบ',
    exampleLead: `ตัวอย่างประกอบนี้ใช้ราคาแพ็กเกจรายปี ${USD_TH.price} (USD) และไม่ใช่รายได้ที่รับประกัน`,
    exampleOne: `30% × ${USD_TH.price} = ${USD_TH.one} ต่อการต่ออายุรายปีของผู้สมัครหนึ่งคน`,
    exampleTen: `ผู้สมัคร 10 คน × 30% × ${USD_TH.price} = ${USD_TH.ten} ต่อปี หากทั้ง 10 คนต่ออายุ`,
    exampleHundred: `ผู้สมัคร 100 คน × 30% × ${USD_TH.price} = ${USD_TH.hundred} ต่อปี หากทั้ง 100 คนต่ออายุ`,
    exampleDisclaimer:
      'ราคาสมัครจริงต่างกันตามประเทศและสโตร์แอป รวมถึงราคาท้องถิ่นของ App Store และ Google Play และภาษี ค่าคอมมิชชันคือ 30% ของยอดที่ผู้สมัครจ่ายจริง เงื่อนไขสุดท้ายจะยืนยันตอนเริ่มงาน',
    faqTitle: 'คำถามที่พบบ่อย',
    faq: [
      {
        question: 'ต้องเสียค่าใช้จ่ายเพื่อเข้าร่วมหรือไม่',
        answer:
          'ไม่ต้อง นี่คือการร่วมงานแบบค่าคอมมิชชันอย่างเดียว ไม่มีค่าเข้าร่วมและไม่มีเงินสดจ่ายล่วงหน้า คุณได้รับส่วนแบ่งรายได้ต่อเนื่อง 30% เมื่อมีแพ็กเกจแบบชำระเงินถูกบันทึกให้คุณ',
      },
      {
        question: 'อัตราค่าคอมมิชชันเท่าไร',
        answer:
          'ครีเอเตอร์ได้รับส่วนแบ่งรายได้ต่อเนื่อง 30% จากแพ็กเกจ Nutree แบบชำระเงินที่ถูกบันทึกผ่านรหัสโปรโมชันหรือลิงก์แนะนำเฉพาะ การร่วมงานเป็นแบบค่าคอมมิชชันอย่างเดียว ไม่มีเงินสดจ่ายล่วงหน้า รอบและวิธีจ่ายเงินจะยืนยันตอนเริ่มงาน',
      },
      {
        question: 'มีจำนวนผู้ติดตามขั้นต่ำหรือไม่',
        answer:
          'ไม่มี หน้านี้ไม่ได้กำหนดขนาดผู้ชมขั้นต่ำ ใบสมัครจะพิจารณาจากช่อง หัวข้อ และตลาดที่คุณส่งมา',
      },
      {
        question: 'การติดตามการแนะนำทำงานอย่างไร',
        answer:
          'หลังเริ่มงาน คุณจะได้รับรหัสโปรโมชันและลิงก์แนะนำของตนเอง แพ็กเกจแบบชำระเงินที่มาจากรหัสหรือลิงก์นั้นจะถูกบันทึกให้คุณ หน้านี้ไม่ได้อธิบายคุกกี้หรือช่วงเวลาการระบุแหล่งที่มาแบบเฉพาะเจาะจง',
      },
      {
        question: 'ต้องเปิดเผยการร่วมงานนี้หรือไม่',
        answer:
          'ต้อง เมื่อพูดถึง Nutree ให้บอกชัดว่าคุณอาจได้รับค่าคอมมิชชันหากมีคนสมัครผ่านรหัสหรือลิงก์ของคุณ ผู้อ่านควรรู้ว่านี่คือการแนะนำที่มีค่าคอมมิชชัน',
      },
      {
        question: 'จ่ายค่าคอมมิชชันเมื่อไร',
        answer:
          'รอบและวิธีจ่ายเงินจะยืนยันตอนเริ่มงาน หน้านี้ไม่ระบุวันโอนหรือยอดขั้นต่ำ ตัวอย่างในส่วนค่าคอมมิชชันเป็นเพียงตัวอย่างประกอบจากราคาแพ็กเกจที่เผยแพร่แล้ว',
      },
    ],
    form: {
      title: 'ส่งใบสมัคร',
      nameLabel: 'ชื่อ-นามสกุล หรือชื่อครีเอเตอร์',
      nameHint: 'ใช้ชื่อที่คุณใช้บนช่องได้',
      emailLabel: 'อีเมล',
      platformLabel: 'แพลตฟอร์มหลัก',
      platformPlaceholder: 'เลือกแพลตฟอร์ม',
      urlLabel: 'URL ของช่องหรือเว็บไซต์',
      urlHint: 'ต้องขึ้นต้นด้วย https:// หรือ http://',
      noteLabel: 'ขนาดผู้ชม หัวข้อ หรือหมายเหตุสั้น ๆ',
      noteHint: 'ไม่บังคับ',
      marketLabel: 'ภาษาหรือตลาด',
      marketPlaceholder: 'เลือกภาษาหรือตลาด',
      submit: 'ส่งใบสมัคร',
      submitting: 'กำลังส่ง…',
      required: 'กรุณากรอกช่องนี้',
      invalidEmail: 'กรอกอีเมลที่ถูกต้อง',
      invalidUrl: 'กรอก URL ที่ขึ้นต้นด้วย http:// หรือ https://',
      invalidPlatform: 'เลือกแพลตฟอร์มหลัก',
      invalidMarket: 'เลือกภาษาหรือตลาด',
      submitError: 'ยังส่งใบสมัครไม่ได้ ลองอีกครั้ง หรือส่งอีเมลโดยตรง',
      successTitle: 'ได้รับใบสมัครแล้ว',
      successBody:
        'ขอบคุณ ทีม Nutree จะพิจารณาใบสมัคร หากต้องการติดตามต่อ คุณส่งอีเมลโดยตรงได้',
      followUp: 'ส่งอีเมลถึง',
      platforms: {
        tiktok: 'TikTok',
        youtube: 'YouTube',
        instagram: 'Instagram',
        threads: 'Threads',
        blog: 'บล็อก',
        newsletter: 'จดหมายข่าว',
        other: 'อื่น ๆ',
      },
      markets: {
        vi: 'ภาษาเวียดนาม',
        en: 'ภาษาอังกฤษ',
        es: 'ภาษาสเปน',
        id: 'ภาษาอินโดนีเซีย',
        th: 'ภาษาไทย',
        other: 'อื่น ๆ',
      },
    },
    appTitle: 'แอป Nutree',
    appBody:
      'Nutree เป็นแอปบนมือถือ ผู้ติดตามดาวน์โหลดจากสโตร์แอป แพ็กเกจแบบชำระเงินขายในแอปหรือผ่านช่องทางที่เผยแพร่บนเว็บไซต์นี้แล้ว',
    appStore: 'App Store',
    googlePlay: 'Google Play',
  },
};

export function affiliateStructuredData(language: AffiliateLanguage) {
  const copy = AFFILIATE_COPY[language];
  const url = `${SITE_CONFIG.url}${AFFILIATE_PATH[language]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebPage',
        '@id': `${url}#affiliate`,
        url,
        name: copy.h1,
        description: copy.metaDescription,
        inLanguage: language,
        isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        inLanguage: language,
        mainEntity: copy.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}
