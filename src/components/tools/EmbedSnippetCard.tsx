'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/cn';

/** Copy-paste iframe snippet with a selectable fallback when the Clipboard API is blocked. */
export function EmbedSnippetCard({
  snippet,
  copyLabel,
  copiedLabel,
  className,
}: {
  snippet: string;
  copyLabel: string;
  copiedLabel: string;
  className?: string;
}) {
  const snippetId = useId();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const field = document.getElementById(snippetId);
      if (field instanceof HTMLTextAreaElement) field.select();
    }
  };

  return (
    <div className={cn('mt-3', className)}>
      <button
        type="button"
        onClick={() => void copy()}
        className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-primary-forest ring-1 ring-primary-forest/15 transition-colors hover:bg-primary-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2"
      >
        {copied ? copiedLabel : copyLabel}
      </button>
      <textarea
        id={snippetId}
        readOnly
        value={snippet}
        rows={4}
        onFocus={(event) => event.currentTarget.select()}
        className="mt-3 w-full rounded-2xl border border-primary-forest/15 bg-white p-3 font-mono text-xs leading-relaxed text-foreground"
      />
    </div>
  );
}
