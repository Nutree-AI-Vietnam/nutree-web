# Adding a site language

The site is published in every language of the mobile app: `vi`, `en`, and the languages in
`INTL_LANGUAGES` (`src/lib/intl-languages.ts`): `es`, `fr`, `de`, `ja`, `zh`, `zh-tw`, `ko`, `th`,
`id`, `ms`, `ru`, `km`, `my`, `ar`. Each of those has `/<code>` (home), `/<code>/<calculator>`,
`/<code>/tools`, the seven policies, `/<code>/faq`, `/<code>/why`, `/<code>/research`,
`/<code>/contact` and `/<code>/delete-account`. Blog and comparison pages exist only in the
languages listed in `BLOG_LOCALES` and `COMPARE_LANGUAGES`.

## Where a language's text lives

- `src/lib/locales/<code>/`: the language's entry of each shared record (home page strings,
  calculator cards, TDEE page, tools index, home FAQ, home metadata, app-preview labels, footer
  titles, the picker's "Language" word). Each file is typed as the `ja` entry of its record, and
  the record imports it.
- `src/lib/calculators/<tool>/<code>.ts`: each calculator's page copy.
- `src/lib/intl-pages/<code>/`: policies, FAQ, Why Nutree, Science & Sources, Contact,
  delete-account and the policy chrome (`ui.ts`).

Every value is a translation of the English source; nothing is added or left out. Keep numbers,
URLs, emails, dates and policy structure exactly as in English (`tests/intl-pages-content.test.ts`
checks it).

## Adding one

1. Add the code to `INTL_LANGUAGES` and `CALCULATOR_LANGUAGES`, and its entries to
   `INTL_HOME_PATH`, `HOME_LANGUAGE_NAMES`, `INTL_OG_LOCALE` and `htmlLang` if its `lang` value
   differs from the code (`src/lib/intl-languages.ts`), plus `ALL_TOOLS_LABEL` and
   `RELATED_CALCULATORS_TITLE` (`src/lib/calculator-labels.ts`).
2. `npm run type-check` then lists every record that misses the language. Create the files above
   (copy the `ja` ones and translate) and import them where the type error points.
3. Add the language to `LANG_OPTIONS` in `src/components/dart/LanguageThemeStage.tsx`, to the
   "free" patterns in `tests/intl-home.test.ts` and `tests/home-nav-and-seo.test.ts`, and to
   `public/llms.txt`.
4. If its script needs it, add a rule in `src/app/globals.css` (Thai, Khmer and Burmese headings
   get extra line height; Arabic headings use letter-spacing 0 so the letters stay joined) and
   check `numberLocale` (Burmese keeps the digits 0–9). Arabic’s default `Intl` numbering is
   already Western digits, so it does not need `ar-u-nu-latn`.
5. `npm run type-check && npm run lint && npm test && npm run build`.

Store links need nothing per language: the App Store link is id-only and the Google Play link has
no `gl`/`hl`, so each store opens the visitor's own country.
