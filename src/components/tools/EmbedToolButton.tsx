'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import {
  buildEmbedSnippet,
  EMBED_BUTTON_LABEL,
  EMBED_COPIED_LABEL,
  EMBED_FALLBACK_HINT,
  type EmbedTool,
} from '@/lib/embed-snippet';
import { EMBED_LANDING_COPY, embedLandingPath, isEmbedLandingLanguage } from '@/lib/embed-landing-content';
import type { CalculatorLanguage } from '@/lib/calculator-tools';
import { cn } from '@/lib/cn';

/**
 * Copies the publisher iframe snippet. When the Clipboard API is blocked, shows a
 * selectable textarea with the same markup so the visitor can copy manually.
 */
export function EmbedToolButton({
  tool,
  language,
  className,
}: {
  tool: EmbedTool;
  language: CalculatorLanguage;
  className?: string;
}) {
  const snippetId = useId();
  const [status, setStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const snippet = buildEmbedSnippet(tool, language);
  const landingLanguage = isEmbedLandingLanguage(language) ? language : 'en';
  const landingHref = embedLandingPath(language);
  const landingLabel = EMBED_LANDING_COPY[landingLanguage].landingLinkLabel;

  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(snippet);
      setStatus('copied');
      window.setTimeout(() => setStatus((current) => (current === 'copied' ? 'idle' : current)), 2500);
    } catch {
      setStatus('fallback');
    }
  };

  return (
    <div className={cn('mt-4', className)}>
      <button
        type="button"
        onClick={() => void copy()}
        className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-primary-forest ring-1 ring-primary-forest/15 transition-colors hover:bg-primary-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2"
      >
        {status === 'copied' ? EMBED_COPIED_LABEL[language] : EMBED_BUTTON_LABEL[language]}
      </button>
      <p className="mt-2 text-sm text-muted">
        <Link
          href={landingHref}
          className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground"
        >
          {landingLabel}
        </Link>
      </p>

      {status === 'fallback' ? (
        <div className="mt-3 max-w-2xl">
          <p className="text-sm text-muted">{EMBED_FALLBACK_HINT[language]}</p>
          <textarea
            id={snippetId}
            readOnly
            value={snippet}
            rows={4}
            onFocus={(event) => event.currentTarget.select()}
            className="mt-2 w-full rounded-2xl border border-primary-forest/15 bg-white p-3 font-mono text-xs leading-relaxed text-foreground"
          />
        </div>
      ) : null}
    </div>
  );
}
