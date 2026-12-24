import { SITE_CONFIG } from './constants';
import type { HomeLanguage } from './intl-languages';
import { ORGANIZATION_ID, organization } from './structured-data';

/** Vietnamese, English and Spanish. Other locales link to the English page. */
export const AFFILIATE_PATH = { vi: '/affiliate', en: '/en/affiliate', es: '/es/affiliate' } as const;

export type AffiliateLanguage = keyof typeof AFFILIATE_PATH;

export const AFFILIATE_ALTERNATES: Record<string, string> = {
  vi: AFFILIATE_PATH.vi,
  en: AFFILIATE_PATH.en,
  es: AFFILIATE_PATH.es,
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

export const AFFILIATE_MARKETS = ['vi', 'en', 'es', 'other'] as const;

export type AffiliateMarket = (typeof AFFILIATE_MARKETS)[number];

export function isAffiliateLanguage(language: string): language is AffiliateLanguage {
  return language === 'vi' || language === 'en' || language === 'es';
}

/** Vietnamese, English and Spanish have their own page. Every other language uses English. */
export function affiliatePath(language: HomeLanguage | string): string {
  if (language === 'vi') return AFFILIATE_PATH.vi;
  if (language === 'es') return AFFILIATE_PATH.es;
  return AFFILIATE_PATH.en;
}

export function affiliateFromPath(pathname: string | null | undefined): AffiliateLanguage | undefined {
  if (!pathname) return undefined;
  const path = pathname.split('?')[0].split('#')[0].replace(/\/$/, '') || '/';
  if (path === AFFILIATE_PATH.vi) return 'vi';
  if (path === AFFILIATE_PATH.en) return 'en';
  if (path === AFFILIATE_PATH.es) return 'es';
  return undefined;
}

/** Footer label. Shown only on Vietnamese, English and Spanish. */
export const AFFILIATE_LINK_LABEL: Record<AffiliateLanguage, string> = {
  vi: 'Đối tác Affiliate',
  en: 'Affiliate',
  es: 'Afiliados',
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
      'Lịch và phương thức chi trả được xác nhận khi onboard. Trang này không nêu ngày chuyển tiền, mức tối thiểu hay số tiền mẫu.',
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
          'Lịch và phương thức chi trả được xác nhận khi onboard. Trang này không nêu ngày chuyển tiền, mức tối thiểu hay số tiền mẫu.',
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
      'The payout schedule and method are confirmed upon onboarding. This page does not state a transfer day, a minimum balance, or a sample amount.',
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
          'Payout schedule and method are confirmed upon onboarding. This page does not state a transfer day, a minimum balance, or a sample amount.',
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
      'El calendario y el método de pago se confirman al incorporarte. Esta página no indica un día de transferencia, un saldo mínimo ni una cantidad de ejemplo.',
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
          'El calendario y el método de pago se confirman al incorporarte. Esta página no indica un día de transferencia, un saldo mínimo ni una cantidad de ejemplo.',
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
        other: 'Otro',
      },
    },
    appTitle: 'La app Nutree',
    appBody:
      'Nutree es una app para el teléfono. Tus seguidores la descargan en las tiendas; los planes de pago se venden en la app o por los canales ya publicados en este sitio.',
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
