import { editorialByline, editorialPath } from './editorial-paths';
import type { HomeLanguage } from './intl-languages';
import { pageFamilyPath } from './intl-page-paths';

export interface EditorialDisclosureCopy {
  before: string;
  byline: string;
  mid: string;
  editorialLabel: string;
  and: string;
  researchLabel: string;
  end: string;
}

const DISCLOSURE: Partial<Record<HomeLanguage, Omit<EditorialDisclosureCopy, 'byline'>>> = {
  vi: {
    before: 'Công thức và nội dung trên trang này do ',
    mid: ' duy trì. Cách làm việc được ghi trong ',
    editorialLabel: 'chính sách biên tập',
    and: ' và ',
    researchLabel: 'Khoa học & nguồn',
    end: '.',
  },
  en: {
    before: 'Formulas and copy on this page are maintained by ',
    mid: '. The working rules are on the ',
    editorialLabel: 'editorial policy',
    and: ' and ',
    researchLabel: 'Science & Sources',
    end: ' pages.',
  },
  es: {
    before: 'Las fórmulas y los textos de esta página los mantiene ',
    mid: '. Las normas de trabajo están en la ',
    editorialLabel: 'política editorial',
    and: ' y en ',
    researchLabel: 'Ciencia y fuentes',
    end: '.',
  },
  ar: {
    before: 'يتولى ',
    mid: ' صيانة الصيغ والنصوص في هذه الصفحة. قواعد العمل في ',
    editorialLabel: 'السياسة التحريرية',
    and: ' و',
    researchLabel: 'العلم والمصادر',
    end: '.',
  },
  ja: {
    before: 'このページの計算式と文章は',
    mid: 'が管理しています。作業ルールは',
    editorialLabel: '編集方針',
    and: 'と',
    researchLabel: '科学的根拠と出典',
    end: 'のページにあります。',
  },
  ko: {
    before: '이 페이지의 공식과 문구는 ',
    mid: '이 관리합니다. 작업 규칙은 ',
    editorialLabel: '편집 정책',
    and: '과 ',
    researchLabel: '과학적 근거와 출처',
    end: ' 페이지에 있습니다.',
  },
  ru: {
    before: 'Формулы и тексты на этой странице ведёт ',
    mid: '. Правила работы изложены на страницах ',
    editorialLabel: 'редакционной политики',
    and: ' и ',
    researchLabel: 'Наука и источники',
    end: '.',
  },
};

const DISCLOSURE_LANGUAGES = new Set<HomeLanguage>(['vi', 'en', 'es', 'ar', 'ja', 'ko', 'ru']);

/** VI / EN / ES / AR / JA / KO / RU get native copy. Every other locale falls back to the English line. */
export function editorialDisclosureCopy(language: HomeLanguage): EditorialDisclosureCopy {
  const localized = DISCLOSURE[language] ?? DISCLOSURE.en!;
  return { ...localized, byline: editorialByline(DISCLOSURE_LANGUAGES.has(language) ? language : 'en') };
}

export function editorialDisclosureLinks(language: HomeLanguage): { editorial: string; research: string } {
  const researchLanguage = DISCLOSURE_LANGUAGES.has(language) ? language : 'en';
  return {
    editorial: editorialPath(language),
    research: pageFamilyPath('research', researchLanguage),
  };
}
