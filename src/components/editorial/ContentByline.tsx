import Link from 'next/link';
import { editorialByline, editorialPath } from '@/lib/editorial-paths';
import type { HomeLanguage } from '@/lib/intl-languages';

/** Team byline linking to the editorial policy. The label is the existing blog byline, not a person. */
export function ContentByline({ language, className }: { language: HomeLanguage; className?: string }) {
  return (
    <p className={className ?? 'mt-3 text-sm text-muted'}>
      <Link
        href={editorialPath(language)}
        className="font-semibold text-foreground underline decoration-primary-teal/50 underline-offset-2"
      >
        {editorialByline(language)}
      </Link>
    </p>
  );
}
