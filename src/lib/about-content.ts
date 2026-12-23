import { SITE_CONFIG } from './constants';
import type { HomeLanguage } from './intl-languages';
import { LEGAL_COMPANY } from './legal-company';
import { ORGANIZATION_ID, organization } from './structured-data';

/** Vietnamese, English and Spanish. Other locales link to the English page. */
export const ABOUT_PATH = { vi: '/about', en: '/en/about', es: '/es/about' } as const;

export type AboutLanguage = keyof typeof ABOUT_PATH;

export const ABOUT_ALTERNATES: Record<string, string> = {
  vi: ABOUT_PATH.vi,
  en: ABOUT_PATH.en,
  es: ABOUT_PATH.es,
  'x-default': ABOUT_PATH.vi,
};

export function isAboutLanguage(language: string): language is AboutLanguage {
  return language === 'vi' || language === 'en' || language === 'es';
}

export function aboutPath(language: HomeLanguage): string {
  if (language === 'vi') return ABOUT_PATH.vi;
  if (language === 'es') return ABOUT_PATH.es;
  return ABOUT_PATH.en;
}

export function aboutFromPath(pathname: string | null | undefined): AboutLanguage | undefined {
  if (!pathname) return undefined;
  const path = pathname.split('?')[0].split('#')[0].replace(/\/$/, '') || '/';
  if (path === ABOUT_PATH.vi) return 'vi';
  if (path === ABOUT_PATH.en) return 'en';
  if (path === ABOUT_PATH.es) return 'es';
  return undefined;
}

/** Footer and byline label. Short, and not a claim about a named author. */
export const ABOUT_LINK_LABEL: Record<HomeLanguage, string> = {
  vi: 'Về Nutree',
  en: 'About Nutree',
  es: 'Sobre Nutree',
  fr: 'À propos de Nutree',
  de: 'Über Nutree',
  ja: 'Nutreeについて',
  zh: '关于 Nutree',
  'zh-tw': '關於 Nutree',
  ko: 'Nutree 소개',
  th: 'เกี่ยวกับ Nutree',
  id: 'Tentang Nutree',
  ms: 'Perihal Nutree',
  ru: 'О Nutree',
  km: 'អំពី Nutree',
  my: 'Nutree အကြောင်း',
  ar: 'عن Nutree',
};

interface AboutCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  companyTitle: string;
  company: string[];
  productTitle: string;
  product: string[];
  calculatorsTitle: string;
  calculators: string[];
  editorialTitle: string;
  editorial: string[];
  /** Shown as-is. There is no named author or reviewer in the repo to put here. */
  authorGap: string;
}

/**
 * TODO(eeat): when a real person is confirmed as author or reviewer, add their name, role and
 * a link to a bio here. Do not invent a name, credential, photo, degree or review date.
 * LEGAL_COMPANY.representative is the registered company representative, not an article author.
 */
export const ABOUT_AUTHOR: { name: string; role: string; url: string } | null = null;

const COMPANY_LINES_VI = [
  `${LEGAL_COMPANY.legalName} (tên giao dịch ${LEGAL_COMPANY.tradeName}).`,
  `Mã số thuế ${LEGAL_COMPANY.taxId}, cấp ngày ${LEGAL_COMPANY.taxIssuedDate} tại ${LEGAL_COMPANY.taxIssuedPlace}.`,
  `Địa chỉ: ${LEGAL_COMPANY.address}.`,
  `Người đại diện trên đăng ký doanh nghiệp: ${LEGAL_COMPANY.representative}.`,
  `Email hỗ trợ: ${LEGAL_COMPANY.email}.`,
];

const COMPANY_LINES_EN = [
  `${LEGAL_COMPANY.legalNameEn} (trading name ${LEGAL_COMPANY.tradeName}).`,
  `Tax ID ${LEGAL_COMPANY.taxId}, issued ${LEGAL_COMPANY.taxIssuedDate} by ${LEGAL_COMPANY.taxIssuedPlaceEn}.`,
  `Address: ${LEGAL_COMPANY.addressEn}.`,
  `Representative on the business registration: ${LEGAL_COMPANY.representative}.`,
  `Support email: ${LEGAL_COMPANY.email}.`,
];

const COMPANY_LINES_ES = [
  `${LEGAL_COMPANY.legalNameEn} (nombre comercial ${LEGAL_COMPANY.tradeName}).`,
  `Número de identificación fiscal ${LEGAL_COMPANY.taxId}, expedido el ${LEGAL_COMPANY.taxIssuedDate} por ${LEGAL_COMPANY.taxIssuedPlaceEn}.`,
  `Dirección: ${LEGAL_COMPANY.addressEn}.`,
  `Representante en el registro mercantil: ${LEGAL_COMPANY.representative}.`,
  `Correo de soporte: ${LEGAL_COMPANY.email}.`,
];

export const ABOUT_COPY: Record<AboutLanguage, AboutCopy> = {
  vi: {
    metaTitle: 'Về Nutree | Nutree',
    metaDescription:
      'Nutree AI Việt Nam làm ứng dụng dinh dưỡng Nutree. Trang này nói công ty là ai, bài viết do đội ngũ ký tên thế nào, và công cụ tính lấy số từ nguồn nào.',
    h1: 'Về Nutree',
    intro:
      'Nutree là ứng dụng dinh dưỡng trên iOS và Android, của công ty dưới đây. Trang này ghi những gì đã công bố: pháp nhân, cách bài viết được ký tên, và cách mỗi công cụ tính dẫn nguồn.',
    companyTitle: 'Công ty',
    company: COMPANY_LINES_VI,
    productTitle: 'Sản phẩm',
    product: [
      'Ứng dụng Nutree ghi bữa ăn, ước tính năng lượng và macro, và điều chỉnh mục tiêu theo quy tắc sản phẩm mô tả trên trang Khoa học & nguồn.',
      'Các con số trong ứng dụng và trên các công cụ tính của website là ước tính. Chúng không phải phép đo chuyển hóa, chẩn đoán hay chỉ định điều trị.',
    ],
    calculatorsTitle: 'Công cụ tính lấy số từ đâu',
    calculators: [
      'Mỗi công cụ tính trên website nêu công thức, giới hạn và danh sách nguồn ngay trên trang đó. Nguồn là tài liệu y tế công cộng hoặc bài báo đã xuất bản, mở từ trang của cơ quan hoặc nhà xuất bản.',
      'Trang Khoa học & nguồn gom cách ứng dụng ước tính mục tiêu và nói rõ phần nào là quy tắc sản phẩm, phần nào là bối cảnh từ tài liệu.',
    ],
    editorialTitle: 'Cách bài viết được ký tên',
    editorial: [
      'Bài trên blog ký tên Đội ngũ Nutree. Đó là byline chung, không phải tên một bác sĩ hay chuyên gia dinh dưỡng.',
      'Bài về sức khỏe không hứa kết quả điều trị. Con số trong bài phải có nguồn. Trang công cụ tính nhắc rằng kết quả không phải tư vấn y tế.',
    ],
    authorGap:
      'Chưa có tên từng người viết hoặc người duyệt chuyên môn trên trang này. Khi có người thật và vai trò được xác nhận, tên sẽ được thêm. Trang không ghi học vị hay chứng chỉ nào.',
  },
  en: {
    metaTitle: 'About Nutree | Nutree',
    metaDescription:
      'Nutree AI Vietnam makes the Nutree nutrition app. This page states who the company is, how articles are bylined, and how each calculator cites its sources.',
    h1: 'About Nutree',
    intro:
      'Nutree is a nutrition app for iOS and Android, from the company below. This page records what is already published: the legal entity, how articles are signed, and how each calculator cites its sources.',
    companyTitle: 'Company',
    company: COMPANY_LINES_EN,
    productTitle: 'Product',
    product: [
      'The Nutree app logs meals, estimates energy and macros, and adjusts targets using the product rules described on the Science & Sources page.',
      'Figures in the app and in the website calculators are estimates. They are not a measurement of metabolism, a diagnosis, or a treatment plan.',
    ],
    calculatorsTitle: 'Where calculator figures come from',
    calculators: [
      'Each calculator on this website states its formula, its limits, and its source list on the page itself. Sources are public-health documents or published papers, opened from the publisher or agency page.',
      'The Science & Sources page collects how the app estimates targets and says which parts are product rules and which parts are context from the literature.',
    ],
    editorialTitle: 'How articles are signed',
    editorial: [
      'Blog posts are signed The Nutree team. That is a shared byline, not the name of a doctor or a dietitian.',
      'Health articles do not promise a treatment result. A figure in an article needs a source. Calculator pages say the result is not medical advice.',
    ],
    authorGap:
      'No individual author or specialist reviewer is named on this page. When a real person and role are confirmed, the name will be added. This page states no degree or credential.',
  },
  es: {
    metaTitle: 'Sobre Nutree | Nutree',
    metaDescription:
      'Nutree AI Vietnam desarrolla la app de nutrición Nutree. Esta página dice quién es la empresa, cómo se firman los artículos y de dónde salen las cifras de cada calculadora.',
    h1: 'Sobre Nutree',
    intro:
      'Nutree es una aplicación de nutrición para iOS y Android, de la empresa que figura abajo. Esta página recoge lo ya publicado: la entidad jurídica, cómo se firman los artículos y cómo cada calculadora cita sus fuentes.',
    companyTitle: 'Empresa',
    company: COMPANY_LINES_ES,
    productTitle: 'Producto',
    product: [
      'La app Nutree registra comidas, estima la energía y los macros, y ajusta los objetivos con las reglas de producto descritas en la página Ciencia y fuentes.',
      'Las cifras de la app y de las calculadoras de esta web son estimaciones. No miden el metabolismo, no son un diagnóstico y no constituyen un plan de tratamiento.',
    ],
    calculatorsTitle: 'De dónde salen las cifras de las calculadoras',
    calculators: [
      'Cada calculadora de esta web indica su fórmula, sus límites y su lista de fuentes en la propia página. Las fuentes son documentos de salud pública o artículos publicados, abiertos en la página del organismo o de la editorial.',
      'La página Ciencia y fuentes reúne cómo la app estima los objetivos y distingue qué parte es una regla de producto y qué parte es contexto de la literatura.',
    ],
    editorialTitle: 'Cómo se firman los artículos',
    editorial: [
      'Los artículos del blog se firman El equipo de Nutree. Es una firma compartida, no el nombre de un médico ni de un dietista-nutricionista.',
      'Los textos de salud no prometen un resultado de tratamiento. Toda cifra de un artículo necesita una fuente. Las páginas de las calculadoras recuerdan que el resultado no es consejo médico.',
    ],
    authorGap:
      'En esta página no figura el nombre de un autor ni de un revisor especialista. Cuando haya una persona real y un cargo confirmados, se añadirá el nombre. Esta página no indica ningún título ni credencial.',
  },
};

export function aboutStructuredData(language: AboutLanguage) {
  const copy = ABOUT_COPY[language];
  const url = `${SITE_CONFIG.url}${ABOUT_PATH[language]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'AboutPage',
        '@id': `${url}#about`,
        url,
        name: copy.h1,
        description: copy.metaDescription,
        inLanguage: language,
        about: { '@id': ORGANIZATION_ID },
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}
