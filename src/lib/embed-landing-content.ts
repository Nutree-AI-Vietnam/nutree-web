import type { HomeLanguage } from './intl-languages';
import { calculatorPath } from './calculator-tools';

export const EMBED_LANDING_PATH = { vi: '/embed', en: '/en/embed', es: '/es/embed' } as const;

export type EmbedLandingLanguage = keyof typeof EMBED_LANDING_PATH;

export const EMBED_LANDING_ALTERNATES: Record<string, string> = {
  vi: EMBED_LANDING_PATH.vi,
  en: EMBED_LANDING_PATH.en,
  es: EMBED_LANDING_PATH.es,
  'x-default': EMBED_LANDING_PATH.en,
};

/** Tools shown on the landing page. Macro stays embeddable from its calculator page. */
export const EMBED_LANDING_TOOLS = ['tdee', 'bmi'] as const;

export function isEmbedLandingLanguage(language: string): language is EmbedLandingLanguage {
  return language === 'vi' || language === 'en' || language === 'es';
}

/** Vietnamese, English and Spanish have their own page. Every other language uses English. */
export function embedLandingPath(language: HomeLanguage | string): string {
  if (language === 'vi') return EMBED_LANDING_PATH.vi;
  if (language === 'es') return EMBED_LANDING_PATH.es;
  return EMBED_LANDING_PATH.en;
}

/** Link text on TDEE/BMI pages. Other languages keep the English label and still open `/en/embed`. */
export const EMBED_LANDING_LINK_LABEL: Record<HomeLanguage, string> = {
  vi: 'Xem trang nhúng công cụ',
  en: 'See the embed page',
  es: 'Ver la página para insertar',
  fr: 'See the embed page',
  de: 'See the embed page',
  ja: '埋め込みページを見る',
  zh: 'See the embed page',
  'zh-tw': 'See the embed page',
  ko: '임베드 페이지 보기',
  th: 'See the embed page',
  id: 'See the embed page',
  ms: 'See the embed page',
  ru: 'Открыть страницу для встраивания',
  km: 'See the embed page',
  my: 'See the embed page',
  ar: 'عرض صفحة التضمين',
};

export function embedLandingFromPath(pathname: string | null | undefined): EmbedLandingLanguage | undefined {
  if (!pathname) return undefined;
  const path = pathname.split('?')[0].split('#')[0].replace(/\/$/, '') || '/';
  if (path === EMBED_LANDING_PATH.vi) return 'vi';
  if (path === EMBED_LANDING_PATH.en) return 'en';
  if (path === EMBED_LANDING_PATH.es) return 'es';
  return undefined;
}

/** Widget documents stay noindex. The landing pages above are indexable. */
export function isEmbedWidgetPath(pathname: string): boolean {
  return pathname === '/embed/tdee' || pathname === '/embed/bmi' || pathname === '/embed/macro';
}

export interface EmbedLandingCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  howTitle: string;
  how: string[];
  sizeNote: string;
  previewTitle: string;
  snippetTitle: string;
  copyLabel: string;
  copiedLabel: string;
  openCalculator: string;
  toolsHubLabel: string;
  creditBefore: string;
  landingLinkLabel: string;
  tdeeName: string;
  bmiName: string;
}

export const EMBED_LANDING_COPY: Record<EmbedLandingLanguage, EmbedLandingCopy> = {
  vi: {
    metaTitle: 'Nhúng công cụ tính Nutree | Nutree',
    metaDescription:
      'Dán một iframe để hiện công cụ tính TDEE hoặc BMI của Nutree trên blog, trang phòng gym hoặc trang huấn luyện. Có mã nhúng và kích thước gợi ý.',
    h1: 'Nhúng công cụ tính Nutree',
    intro:
      'Sao chép đoạn mã bên dưới, dán vào trang của bạn, và giữ dòng ghi nguồn ngay sau iframe. Widget tải từ nutreeai.com và chạy trên trình duyệt của người đọc.',
    howTitle: 'Cách nhúng',
    how: [
      'Chọn công cụ tính TDEE hoặc BMI, rồi sao chép mã iframe và dòng ghi nguồn.',
      'Dán mã vào chỗ bạn muốn hiện công cụ: bài viết, trang dịch vụ hoặc trang tài nguyên.',
      'Giữ liên kết ghi nguồn. Chữ trên liên kết chỉ là tên thương hiệu Nutree.',
    ],
    sizeNote:
      'Mã mặc định dùng width="100%" và height="520". Nếu cột hẹp làm form bị cắt, tăng height. Chiều rộng 100% để widget theo khung chứa.',
    previewTitle: 'Xem trước',
    snippetTitle: 'Mã để dán',
    copyLabel: 'Sao chép mã nhúng',
    copiedLabel: 'Đã sao chép mã nhúng',
    openCalculator: 'Mở trang công cụ đầy đủ',
    toolsHubLabel: 'Công cụ tính',
    creditBefore: 'Công cụ của ',
    landingLinkLabel: 'Xem trang nhúng công cụ',
    tdeeName: 'Công cụ tính TDEE',
    bmiName: 'Công cụ tính BMI',
  },
  en: {
    metaTitle: 'Embed Nutree calculators | Nutree',
    metaDescription:
      'Paste one iframe to show the Nutree TDEE or BMI calculator on a fitness blog, gym site, coaching page or health resource. Includes the snippet and size guidance.',
    h1: 'Embed Nutree calculators',
    intro:
      'Copy the snippet below, paste it on your page, and keep the credit line that follows the iframe. The widget loads from nutreeai.com and runs in the reader’s browser.',
    howTitle: 'How to embed',
    how: [
      'Pick the TDEE or BMI calculator, then copy the iframe markup and the credit line.',
      'Paste the snippet where the calculator should appear: an article, a services page, or a resource list.',
      'Keep the credit link. The anchor text is the brand name Nutree.',
    ],
    sizeNote:
      'The default snippet uses width="100%" and height="520". Raise the height if a narrow column clips the form. Width 100% lets the widget follow its container.',
    previewTitle: 'Live preview',
    snippetTitle: 'Snippet to paste',
    copyLabel: 'Copy embed code',
    copiedLabel: 'Embed code copied',
    openCalculator: 'Open the full calculator page',
    toolsHubLabel: 'Calculators',
    creditBefore: 'Calculators by ',
    landingLinkLabel: 'See the embed page',
    tdeeName: 'TDEE calculator',
    bmiName: 'BMI calculator',
  },
  es: {
    metaTitle: 'Insertar calculadoras Nutree | Nutree',
    metaDescription:
      'Pega un iframe para mostrar la calculadora TDEE o de IMC de Nutree en un blog de fitness, un gimnasio, una web de entrenamiento o un recurso de salud. Incluye el código y la medida recomendada.',
    h1: 'Insertar calculadoras Nutree',
    intro:
      'Copia el fragmento de abajo, pégalo en tu página y deja la línea de crédito que sigue al iframe. El widget se carga desde nutreeai.com y funciona en el navegador de quien lee.',
    howTitle: 'Cómo insertarlo',
    how: [
      'Elige la calculadora TDEE o de IMC y copia el iframe junto con la línea de crédito.',
      'Pega el código donde deba verse la calculadora: un artículo, una página de servicios o un listado de recursos.',
      'Conserva el enlace de crédito. El texto del enlace es solo el nombre de marca Nutree.',
    ],
    sizeNote:
      'El fragmento usa width="100%" y height="520". Sube la altura si una columna estrecha corta el formulario. El ancho al 100% hace que el widget siga a su contenedor.',
    previewTitle: 'Vista previa',
    snippetTitle: 'Código para pegar',
    copyLabel: 'Copiar código de inserción',
    copiedLabel: 'Código de inserción copiado',
    openCalculator: 'Abrir la página completa de la calculadora',
    toolsHubLabel: 'Calculadoras',
    creditBefore: 'Calculadoras de ',
    landingLinkLabel: 'Ver la página para insertar',
    tdeeName: 'Calculadora TDEE',
    bmiName: 'Calculadora de IMC',
  },
};

export function embedLandingCalculatorHref(tool: 'tdee' | 'bmi', language: EmbedLandingLanguage): string {
  return calculatorPath(tool, language);
}

export const EMBED_LANDING_TOOLS_HUB_PROMPT: Record<HomeLanguage, string> = {
  vi: 'Muốn đưa công cụ tính TDEE hoặc BMI lên trang của bạn?',
  en: 'Want the TDEE or BMI calculator on your own site?',
  es: '¿Quieres la calculadora TDEE o de IMC en tu propia web?',
  fr: 'Want the TDEE or BMI calculator on your own site?',
  de: 'Want the TDEE or BMI calculator on your own site?',
  ja: 'Want the TDEE or BMI calculator on your own site?',
  zh: 'Want the TDEE or BMI calculator on your own site?',
  'zh-tw': 'Want the TDEE or BMI calculator on your own site?',
  ko: 'Want the TDEE or BMI calculator on your own site?',
  th: 'Want the TDEE or BMI calculator on your own site?',
  id: 'Want the TDEE or BMI calculator on your own site?',
  ms: 'Want the TDEE or BMI calculator on your own site?',
  ru: 'Want the TDEE or BMI calculator on your own site?',
  km: 'Want the TDEE or BMI calculator on your own site?',
  my: 'Want the TDEE or BMI calculator on your own site?',
  ar: 'Want the TDEE or BMI calculator on your own site?',
};

export const EMBED_LANDING_TOOLS_HUB_LINK: Record<HomeLanguage, string> = {
  vi: 'Nhúng công cụ tính Nutree',
  en: 'Embed Nutree calculators',
  es: 'Insertar calculadoras Nutree',
  fr: 'Embed Nutree calculators',
  de: 'Embed Nutree calculators',
  ja: 'Embed Nutree calculators',
  zh: 'Embed Nutree calculators',
  'zh-tw': 'Embed Nutree calculators',
  ko: 'Embed Nutree calculators',
  th: 'Embed Nutree calculators',
  id: 'Embed Nutree calculators',
  ms: 'Embed Nutree calculators',
  ru: 'Embed Nutree calculators',
  km: 'Embed Nutree calculators',
  my: 'Embed Nutree calculators',
  ar: 'Embed Nutree calculators',
};
