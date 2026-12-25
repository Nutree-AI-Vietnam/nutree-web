import Link from 'next/link';
import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { ProteinCalculator } from '@/components/tools/ProteinCalculator';
import { ProteinReferenceTable, showsProteinReferenceTable } from '@/components/tools/ProteinReferenceTable';
import type { HomeLanguage } from '@/lib/intl-languages';
import { PROTEIN_ARTICLE, PROTEIN_COPY, PROTEIN_SOURCES } from '@/lib/protein-content';

/** The protein calculator page in one language. */
export function ProteinCalculatorPage({ language }: { language: HomeLanguage }) {
  const article = PROTEIN_ARTICLE[language];
  return (
    <CalculatorPageShell
      tool="protein"
      language={language}
      copy={PROTEIN_COPY[language]}
      sources={PROTEIN_SOURCES}
      extra={
        article && (
          <p className="mt-10 text-base leading-relaxed text-muted">
            {article.intro}{' '}
            <Link
              href={article.href}
              className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2"
            >
              {article.anchor}
            </Link>
            .
          </p>
        )
      }
      afterTool={showsProteinReferenceTable(language) ? <ProteinReferenceTable language={language} /> : null}
    >
      <ProteinCalculator language={language} />
    </CalculatorPageShell>
  );
}
