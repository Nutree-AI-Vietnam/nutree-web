/**
 * Edge-safe HTTP Accept negotiation helpers for Markdown for Agents (`Accept: text/markdown`).
 * Kept free of Node-only imports so `src/middleware.ts` can import it directly.
 */

interface MediaRange {
  type: string;
  subtype: string;
  q: number;
  specificity: number;
  index: number;
}

function parseAcceptHeader(header: string): MediaRange[] {
  const ranges: MediaRange[] = [];
  header.split(',').forEach((part, index) => {
    const [mediaRaw, ...params] = part.split(';');
    const media = mediaRaw.trim().toLowerCase();
    const slash = media.indexOf('/');
    if (slash <= 0 || slash === media.length - 1) return;

    const type = media.slice(0, slash).trim();
    const subtype = media.slice(slash + 1).trim();
    if (!type || !subtype) return;

    let q = 1;
    for (const param of params) {
      const [keyRaw, valueRaw] = param.split('=');
      if (keyRaw?.trim().toLowerCase() !== 'q') continue;
      const value = valueRaw?.trim();
      if (!value || !/^(?:0(?:\.\d+)?|1(?:\.0+)?)$/.test(value)) return;
      q = Number(value);
    }

    const specificity = type === '*' ? 0 : subtype === '*' ? 1 : 2;
    ranges.push({ type, subtype, q, specificity, index });
  });
  return ranges;
}

function qualityFor(ranges: MediaRange[], targetType: string, targetSubtype: string): number {
  let best: MediaRange | undefined;
  for (const range of ranges) {
    const matches =
      (range.type === targetType && range.subtype === targetSubtype) ||
      (range.type === targetType && range.subtype === '*') ||
      (range.type === '*' && range.subtype === '*');
    if (!matches) continue;
    if (!best || range.specificity > best.specificity || (range.specificity === best.specificity && range.q > best.q)) {
      best = range;
    }
  }
  return best ? best.q : 0;
}

/**
 * Returns true only when the client explicitly asks for `text/markdown` with a non-zero q-value
 * that is at least as high as its `text/html` preference.
 * Browsers (`text/html,...`), wildcard Accept headers, and empty headers always stay HTML.
 */
export function prefersMarkdown(acceptHeader: string | null | undefined): boolean {
  if (!acceptHeader) return false;
  const ranges = parseAcceptHeader(acceptHeader);
  const explicitMarkdown = ranges.find((range) => range.type === 'text' && range.subtype === 'markdown');
  if (!explicitMarkdown || explicitMarkdown.q <= 0) return false;

  const htmlQ = qualityFor(ranges, 'text', 'html');
  return explicitMarkdown.q >= htmlQ;
}

/**
 * Paths that should never be rewritten to the Markdown renderer (internal/API/admin/discovery endpoints).
 */
export function isMarkdownNegotiablePath(pathname: string): boolean {
  if (!pathname.startsWith('/')) return false;
  if (
    pathname === '/mcp' ||
    pathname.startsWith('/api/') ||
    pathname === '/api' ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/.well-known/') ||
    pathname.startsWith('/_next/')
  ) {
    return false;
  }
  return true;
}
