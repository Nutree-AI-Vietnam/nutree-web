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
};

/** VI / EN / ES get native copy. Every other locale falls back to the English line. */
export function editorialDisclosureCopy(language: HomeLanguage): EditorialDisclosureCopy {
  const localized = DISCLOSURE[language] ?? DISCLOSURE.en!;
  return { ...localized, byline: editorialByline(language === 'vi' || language === 'en' || language === 'es' ? language : 'en') };
}

export function editorialDisclosureLinks(language: HomeLanguage): { editorial: string; research: string } {
  const researchLanguage = language === 'vi' || language === 'en' || language === 'es' ? language : 'en';
  return {
    editorial: editorialPath(language),
    research: pageFamilyPath('research', researchLanguage),
  };
}
