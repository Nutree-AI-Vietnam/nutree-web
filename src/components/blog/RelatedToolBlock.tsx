import Link from 'next/link';
import { relatedToolBlock, type RelatedToolBlockCopy } from '@/lib/blog-related-tools';
import type { BlogLocale } from '@/lib/blog-locales';

const linkClassName =
  'font-medium text-primary-forest underline decoration-primary-teal decoration-2 underline-offset-[3px]';

function renderTemplate(copy: RelatedToolBlockCopy) {
  const pieces = copy.template.split(/\{(\d+)\}/);
  return pieces.map((piece, index) => {
    if (index % 2 === 0) return piece;
    const link = copy.links[Number(piece)];
    if (!link) return null;
    return (
      <Link key={link.href} href={link.href} className={linkClassName}>
        {link.anchor}
      </Link>
    );
  });
}

/** A short tool link under a calorie or explainer post. Renders nothing when the post has no mapping. */
export function RelatedToolBlock({ locale, slug }: { locale: BlogLocale; slug: string }) {
  const copy = relatedToolBlock(locale, slug);
  if (!copy) return null;

  return (
    <aside aria-label={copy.heading} className="mt-10 rounded-2xl border border-primary-forest/15 bg-white p-5">
      <h2 className="font-display text-xl font-bold text-foreground">{copy.heading}</h2>
      <p className="mt-3 text-base leading-relaxed text-muted">{renderTemplate(copy)}</p>
    </aside>
  );
}
