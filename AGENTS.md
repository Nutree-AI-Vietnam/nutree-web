# Web Landing Page - Codex Context

## Quick Reference

| Item | Value |
|------|-------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript 5+ (strict) |
| **Styling** | Tailwind CSS 3.4 |
| **Animation** | Framer Motion 11 |
| **Package Manager** | npm |

## SEO rules (every page)

Before creating or editing any page, read `seo-process.md` and `content-pillars.md` and follow them:
they apply every time, without being asked, and win over `content/blog/README.md` where stricter.
Business context (audience, competitors, tone, what never to claim) is in `site-context.md`;
campaign status and next steps are in `seo-roadmap.md`.

## Blog content (MDX)

Vietnamese articles live in `content/blog/<slug>.mdx` and are published at `/blog/<slug>`; English
articles live in `content/blog/en/<slug>.mdx` and are published at `/en/blog/<slug>`, a separate blog
paired with the Vietnamese one by `hreflang`. Japanese articles live in `content/blog/ja/<slug>.mdx` and
are published at `/ja/blog/<slug>`, a third blog (see "Japanese posts" in `content/blog/README.md`). Spanish, French,
German and Chinese blogs (`content/blog/<es|fr|de|zh>/`, published at `/<code>/blog/<slug>`) already have posts.
`/es/blog` and `/fr/blog` are live and indexable. `/de/blog` and `/zh/blog` are live, but they stay noindex
(and out of the sitemap and hreflang) because those locales are in `NOINDEX_LOCALES` (`src/lib/noindex-locales.ts`:
ar, km, my, zh, de). An empty blog still stays hidden (noindex, no sitemap, no links) until its first post;
see "Spanish, French, German and Chinese posts" in `content/blog/README.md`. Before writing or
editing a post, read `content-pillars.md` (6 Content Pillars, writing craft, anti-AI-slop rules &
10-point QA gate), `seo-process.md`, and `content/blog/README.md`: it defines the file name, frontmatter, categories,
allowed components and the health-content rules. `npm run build` validates every post.

- Loading and validation: `src/lib/blog.ts`
- Languages (URLs, UI text): `src/lib/blog-locales.ts`
- Categories: `src/lib/blog-categories.ts`
- MDX components and styles: `src/components/blog/` (allowed in posts: `<Callout>`, `<AppCta />`, `<DishCalorieBuilder />` — see `content/blog/README.md`)
- Routes: `src/components/blog/blog-routes.tsx`, re-exported by `src/app/(vi-static)/blog/` and
  `src/app/(en)/en/blog/`; the languages under `/<lang>/` (`/es`, `/fr`, `/de`, `/ja`, `/zh` blogs) go through
  `src/components/blog/intl-blog-routes.tsx` and `src/app/(intl)/[lang]/blog/`
  (RSS feeds at `/blog/feed.xml` and `/<code>/blog/feed.xml`)
- Empty blogs: `blogHasPosts(locale)` in `src/lib/blog.ts` is the one test for "this blog has a post" (sitemap, index
  metadata, home page). Client components use `src/lib/blog-live.ts`, filled by `next.config.js` from the same folders
- Adding a language: add its code to `BlogLocale` and `BLOG_LOCALE_LIST`, add one entry to `BLOG_LOCALES`
  in `src/lib/blog-locales.ts` (text and categories included; `blog-locale-ja.ts` is the model) and put
  its posts in the `contentDir` folder (keep a `.gitkeep` there until the first post)
- **Blog images rule:** Do NOT use Cloudflare Workers AI to generate blog images; use free commercial-license photos (Unsplash, Pexels, or Openverse CC0/CC-BY) processed via `npm run blog:image`.

## Architecture

```
src/
├── app/              # Next.js App Router
│   ├── layout.tsx    # Root layout (fonts, header, footer)
│   ├── page.tsx      # Home page
│   ├── globals.css   # Global styles + Tailwind
│   └── changelog/    # Changelog page (ISR)
│
├── components/       # React components
│   ├── ui/           # Atomic components (Logo, StoreBadges, PhoneMockup)
│   ├── layout/       # Header, Footer, MobileMenu, AuroraBackground
│   └── sections/     # Page sections (Hero, Features, etc.)
│
├── lib/              # Utilities
│   ├── cn.ts         # clsx + tailwind-merge helper
│   ├── constants.ts  # Site config, nav links
│   └── utils.ts      # Shared utilities
│
├── hooks/            # Custom React hooks
│
└── types/            # TypeScript definitions
    └── index.ts
```

## Critical Commands

```bash
# Development
npm run dev

# Build
npm run build

# Type check
npm run type-check

# Lint
npm run lint

# Full check before commit
npm run type-check && npm run lint && npm run build
```

## Component Structure

```tsx
// Standard component pattern
import { cn } from '@/lib/cn';

interface MyComponentProps {
  className?: string;
  children: React.ReactNode;
}

export function MyComponent({ className, children }: MyComponentProps) {
  return (
    <div className={cn('base-styles', className)}>
      {children}
    </div>
  );
}
```

## Styling

### Tailwind + cn() Pattern
```tsx
import { cn } from '@/lib/cn';

// Merge classes safely
<div className={cn(
  'px-4 py-2',           // Base styles
  isActive && 'bg-primary', // Conditional
  className              // Override from props
)} />
```

### Design Tokens (in tailwind.config.ts)
```
Colors:
- primary-forest: #1A4739
- primary-teal: #29B6A1
- primary-emerald: #2D8B70
- background: #FAFCFB
- foreground: #0F1F1A

Fonts:
- Be Vietnam Pro (display and body, `--font-be-vietnam`)
```

## Animation

### Framer Motion Patterns
```tsx
import { motion } from 'framer-motion';

// Fade in on mount
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>

// Scroll-triggered
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
>
```

### CSS Animations (globals.css)
```css
@keyframes aurora-shift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(50px, 30px) scale(1.1); }
}
```

## File Naming

- `PascalCase.tsx` for components
- `kebab-case.ts` for utilities
- `page.tsx` for Next.js pages
- `layout.tsx` for layouts

## Image Handling

```tsx
import Image from 'next/image';

<Image
  src="/logo.png"
  alt="Nutree Logo"
  width={120}
  height={40}
  priority // For above-the-fold images
/>
```

## Navigation

Defined in `lib/constants.ts`:
```ts
export const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How It Works' },
  // ...
];
```

## Key Components

| Component | Location | Purpose |
|-----------|----------|---------|
| Header | `components/layout/Header.tsx` | Sticky nav |
| Footer | `components/layout/Footer.tsx` | Site footer |
| Hero | `components/sections/Hero.tsx` | Hero section |
| AuroraBackground | `components/layout/AuroraBackground.tsx` | Animated bg |

## Common Gotchas

1. **Type errors** → Run `npm run type-check`
2. **Styling not applying** → Check Tailwind class names
3. **Animation janky** → Use `will-change` or check rerenders
4. **Image not loading** → Check `next.config.js` domains
5. **Hydration mismatch** → Use `useEffect` for client-only

## Environment

No env vars required for landing page (static).

For API integration (future):
```
NEXT_PUBLIC_API_URL=...
```

## Build Output

- Static HTML export possible
- Server components by default
- Client components marked with `'use client'`

## Performance Targets

- Lighthouse: 95+
- FCP: <1.8s
- LCP: <2.5s
- Bundle: <60kB gzipped
