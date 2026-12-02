import { createRequire } from 'node:module';
import path from 'node:path';

// scripts/blog-live-locales.cjs is plain CommonJS because next.config.js loads it.
const load = createRequire(path.join(process.cwd(), 'package.json'));
const script = load('./scripts/blog-live-locales.cjs') as {
  liveBlogLocales: (rootDir?: string, includeDrafts?: boolean) => string[];
};

/** The blog languages with a post, as next.config.js computes them for the browser. */
export const liveBlogLocales = script.liveBlogLocales;
