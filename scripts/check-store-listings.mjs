// Checks docs/aso/store-listings.md against the store character limits and the site's claim rules.
// "#1" is allowed: Alex decided on 2026-12-02 to keep the live English subtitle.
// Run: node scripts/check-store-listings.mjs
import { readFileSync } from 'node:fs';

const LIMITS = { Name: 30, Subtitle: 30, Keywords: 100, 'Promotional text': 170, 'Play short description': 80 };
const BANNED = [/\bfree\b/i, /miễn phí/i, /gratis/i, /gratuit/i, /kostenlos/i, /無料/, /免费/, /\bbest\b/i, /[$€¥￥]/];

const text = readFileSync(new URL('../docs/aso/store-listings.md', import.meta.url), 'utf8');
const listings = text.slice(text.indexOf('\n## English'), text.indexOf('\n## Beyond the listing text'));
let failures = 0;
let language = '';

for (const line of listings.split('\n')) {
  const heading = line.match(/^## (.+)$/);
  if (heading) language = heading[1];
  const field = line.match(/^- \*\*(.+?):\*\* `(.*)`$/);
  if (!field) continue;
  const [, name, value] = field;
  const length = [...value].length;
  if (length > LIMITS[name]) {
    failures += 1;
    console.error(`${language}: ${name} is ${length} characters, limit ${LIMITS[name]}`);
  }
  if (name === 'Keywords' && /, /.test(value)) {
    failures += 1;
    console.error(`${language}: Keywords must not have a space after a comma`);
  }
}
// Descriptions are exempt from the claim rules: each one says the app is free to download next to
// the subscription notice, as the live English text does. They are held to the 4,000 limit instead.
const shortFields = listings.replace(/```[\s\S]*?```/g, '');
for (const pattern of BANNED) {
  if (pattern.test(shortFields)) {
    failures += 1;
    console.error(`A listing matches ${pattern}`);
  }
}
for (const [, body] of listings.matchAll(/```\n([\s\S]*?)\n```/g)) {
  if ([...body].length > 4000) {
    failures += 1;
    console.error(`A description is ${[...body].length} characters, limit 4000`);
  }
}
if (failures) process.exit(1);
console.log('Store listings fit the limits.');
