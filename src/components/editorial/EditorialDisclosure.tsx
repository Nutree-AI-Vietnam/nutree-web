import Link from 'next/link';
import { editorialDisclosureCopy, editorialDisclosureLinks } from '@/lib/editorial-disclosure';
import type { HomeLanguage } from '@/lib/intl-languages';
import { cn } from '@/lib/cn';

const linkClass =
  'font-semibold text-primary-forest underline decoration-primary-teal/50 underline-offset-2 hover:text-foreground';

/**
 * One or two lines on how formulas and copy are maintained. The byline is the team name already
 * used on the blog. No named reviewer, clinician badge, or invented credential.
 */
export function EditorialDisclosure({
  language,
  className,
}: {
  language: HomeLanguage;
  className?: string;
}) {
  const copy = editorialDisclosureCopy(language);
  const links = editorialDisclosureLinks(language);

  return (
    <p className={cn('mt-3 max-w-2xl text-sm leading-relaxed text-muted', className)}>
      {copy.before}
      {copy.byline}
      {copy.mid}
      <Link href={links.editorial} className={linkClass}>
        {copy.editorialLabel}
      </Link>
      {copy.and}
      <Link href={links.research} className={linkClass}>
        {copy.researchLabel}
      </Link>
      {copy.end}
    </p>
  );
}
