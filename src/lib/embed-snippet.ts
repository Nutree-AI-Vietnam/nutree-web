import { SITE_CONFIG } from './constants';
import {
  CALCULATOR_LANGUAGES,
  calculatorPath,
  type CalculatorLanguage,
  type CalculatorTool,
} from './calculator-tools';

/** Tools that ship an embeddable iframe widget. */
export const EMBED_TOOLS = ['tdee', 'bmi', 'macro'] as const satisfies readonly CalculatorTool[];
export type EmbedTool = (typeof EMBED_TOOLS)[number];

export function isEmbedTool(value: string | null | undefined): value is EmbedTool {
  return EMBED_TOOLS.some((tool) => tool === value);
}

export function isCalculatorLanguage(value: string | null | undefined): value is CalculatorLanguage {
  return CALCULATOR_LANGUAGES.some((language) => language === value);
}

/** Default locale when `?lang=` is missing or unknown. */
export const EMBED_DEFAULT_LANG: CalculatorLanguage = 'vi';

export function parseEmbedLang(value: string | null | undefined): CalculatorLanguage {
  return isCalculatorLanguage(value) ? value : EMBED_DEFAULT_LANG;
}

/** Button label on the full calculator page ("Embed this tool"). */
export const EMBED_BUTTON_LABEL: Record<CalculatorLanguage, string> = {
  vi: 'Nhúng công cụ này',
  en: 'Embed this tool',
  es: 'Insertar esta herramienta',
  fr: 'Intégrer cet outil',
  de: 'Dieses Tool einbetten',
  ja: 'このツールを埋め込む',
  zh: '嵌入此工具',
  'zh-tw': '嵌入此工具',
  ko: '이 도구 임베드하기',
  th: 'ฝังเครื่องมือนี้',
  id: 'Sematkan alat ini',
  ms: 'Benamkan alat ini',
  ru: 'Встроить этот инструмент',
  km: 'បង្កប់ឧបករណ៍នេះ',
  my: 'ဤကိရိယာကို မြှုပ်နှံရန်',
  ar: 'ضمّن هذه الأداة',
};

export const EMBED_COPIED_LABEL: Record<CalculatorLanguage, string> = {
  vi: 'Đã sao chép mã nhúng',
  en: 'Embed code copied',
  es: 'Código de inserción copiado',
  fr: 'Code d’intégration copié',
  de: 'Einbettungscode kopiert',
  ja: '埋め込みコードをコピーしました',
  zh: '已复制嵌入代码',
  'zh-tw': '已複製嵌入程式碼',
  ko: '임베드 코드를 복사했습니다',
  th: 'คัดลอกรหัสฝังแล้ว',
  id: 'Kode sematan disalin',
  ms: 'Kod benaman disalin',
  ru: 'Код встраивания скопирован',
  km: 'បានចម្លងកូដបង្កប់',
  my: 'မြှုပ်နှံကုဒ်ကို ကူးယူပြီးပါပြီ',
  ar: 'تم نسخ شفرة التضمين',
};

export const EMBED_FALLBACK_HINT: Record<CalculatorLanguage, string> = {
  vi: 'Không sao chép được. Hãy chọn và sao chép mã bên dưới.',
  en: 'Could not copy automatically. Select and copy the code below.',
  es: 'No se pudo copiar automáticamente. Selecciona y copia el código de abajo.',
  fr: 'Copie automatique impossible. Sélectionnez et copiez le code ci-dessous.',
  de: 'Automatisches Kopieren fehlgeschlagen. Bitte den Code unten markieren und kopieren.',
  ja: '自動コピーできませんでした。下のコードを選択してコピーしてください。',
  zh: '无法自动复制。请选择并复制下方代码。',
  'zh-tw': '無法自動複製。請選取並複製下方程式碼。',
  ko: '자동으로 복사할 수 없습니다. 아래 코드를 선택해 복사하세요.',
  th: 'คัดลอกอัตโนมัติไม่ได้ โปรดเลือกแล้วคัดลอกรหัสด้านล่าง',
  id: 'Tidak dapat menyalin otomatis. Pilih dan salin kode di bawah.',
  ms: 'Tidak dapat menyalin secara automatik. Pilih dan salin kod di bawah.',
  ru: 'Не удалось скопировать автоматически. Выделите и скопируйте код ниже.',
  km: 'មិនអាចចម្លងដោយស្វ័យប្រវត្តិបានទេ។ សូមជ្រើសរើស ហើយចម្លងកូដខាងក្រោម។',
  my: 'အလိုအလျောက် ကူးယူမရပါ။ အောက်က ကုဒ်ကို ရွေးပြီး ကူးယူပါ။',
  ar: 'تعذّر النسخ تلقائيًا. حدّد الشفرة أدناه وانسخها.',
};

/**
 * Short iframe title / credit noun for each embed tool. Vietnamese matches the published
 * example ("Công cụ tính TDEE"); other locales keep a natural "… calculator" form.
 */
const EMBED_TOOL_LABEL: Record<EmbedTool, Record<CalculatorLanguage, string>> = {
  tdee: {
    vi: 'Công cụ tính TDEE',
    en: 'TDEE calculator',
    es: 'Calculadora TDEE',
    fr: 'Calculateur TDEE',
    de: 'TDEE-Rechner',
    ja: 'TDEE計算ツール',
    zh: 'TDEE 计算器',
    'zh-tw': 'TDEE 計算器',
    ko: 'TDEE 계산기',
    th: 'เครื่องคำนวณ TDEE',
    id: 'Kalkulator TDEE',
    ms: 'Kalkulator TDEE',
    ru: 'Калькулятор TDEE',
    km: 'ម៉ាស៊ីនគណនា TDEE',
    my: 'TDEE တွက်ချက်စက်',
    ar: 'حاسبة TDEE',
  },
  bmi: {
    vi: 'Công cụ tính BMI',
    en: 'BMI calculator',
    es: 'Calculadora de IMC',
    fr: 'Calculateur d’IMC',
    de: 'BMI-Rechner',
    ja: 'BMI計算ツール',
    zh: 'BMI 计算器',
    'zh-tw': 'BMI 計算器',
    ko: 'BMI 계산기',
    th: 'เครื่องคำนวณ BMI',
    id: 'Kalkulator BMI',
    ms: 'Kalkulator BMI',
    ru: 'Калькулятор ИМТ',
    km: 'ម៉ាស៊ីនគណនា BMI',
    my: 'BMI တွက်ချက်စက်',
    ar: 'حاسبة مؤشر كتلة الجسم',
  },
  macro: {
    vi: 'Công cụ tính macro',
    en: 'Macro calculator',
    es: 'Calculadora de macros',
    fr: 'Calculateur de macros',
    de: 'Makro-Rechner',
    ja: 'マクロ計算ツール',
    zh: '宏量营养素计算器',
    'zh-tw': '巨量營養素計算器',
    ko: '매크로 계산기',
    th: 'เครื่องคำนวณแมโคร',
    id: 'Kalkulator makro',
    ms: 'Kalkulator makro',
    ru: 'Калькулятор макросов',
    km: 'ម៉ាស៊ីនគណនាម៉ាក្រូ',
    my: 'မက်ခရို တွက်ချက်စက်',
    ar: 'حاسبة المغذيات الكبرى',
  },
};

/**
 * The only clickable credit. Brand text only: a keyword such as "TDEE calculator" as the
 * anchor would look like a widget link scheme. The tool name stays in the iframe title.
 * Every locale uses the brand name Nutree.
 */
export const EMBED_CREDIT_ANCHOR: Record<CalculatorLanguage, string> = {
  vi: 'Nutree',
  en: 'Nutree',
  es: 'Nutree',
  fr: 'Nutree',
  de: 'Nutree',
  ja: 'Nutree',
  zh: 'Nutree',
  'zh-tw': 'Nutree',
  ko: 'Nutree',
  th: 'Nutree',
  id: 'Nutree',
  ms: 'Nutree',
  ru: 'Nutree',
  km: 'Nutree',
  my: 'Nutree',
  ar: 'Nutree',
};

/** Brand homepage used by the widget credit. Never a keyword URL. */
export const EMBED_CREDIT_HREF = SITE_CONFIG.url;

export const EMBED_CREDIT_REL = 'nofollow noopener noreferrer';

export function embedToolLabel(tool: EmbedTool, language: CalculatorLanguage): string {
  return EMBED_TOOL_LABEL[tool][language];
}

/** Canonical URL of the full localized calculator page. */
export function embedCanonicalUrl(tool: EmbedTool, language: CalculatorLanguage): string {
  return `${SITE_CONFIG.url}${calculatorPath(tool, language)}`;
}

/** Absolute iframe src for the embed widget. */
export function embedIframeSrc(tool: EmbedTool, language: CalculatorLanguage): string {
  const params = new URLSearchParams({ lang: language, ref: 'embed' });
  return `${SITE_CONFIG.url}/embed/${tool}?${params.toString()}`;
}

/**
 * HTML publishers paste on their site. One credit link, outside the iframe, with brand-only
 * anchor text pointing at the homepage. rel=nofollow keeps the widget credit inside Google's
 * widget-link guidance.
 */
export function buildEmbedSnippet(tool: EmbedTool, language: CalculatorLanguage): string {
  const label = embedToolLabel(tool, language);
  const credit = `<a href="${EMBED_CREDIT_HREF}" rel="${EMBED_CREDIT_REL}">${EMBED_CREDIT_ANCHOR[language]}</a>`;

  return [
    `<iframe src="${embedIframeSrc(tool, language)}" width="100%" height="520" loading="lazy" title="${label}"></iframe>`,
    `<p>${credit}</p>`,
  ].join('\n');
}
