# Be Vietnam Pro (self-hosted)

Loaded in `src/components/layout/RootDocument.tsx` with `next/font/local`, exposed as `--font-be-vietnam`.

Each file holds one weight with Google Fonts' `latin` and `vietnamese` ranges merged. Google's
own split also declares `latin-ext`, whose range overlaps Vietnamese letters (ă, đ, ơ, ư), so
browsers fetched three files per weight; one file per weight replaces those 15 files (127 KB)
with 5 (77 KB). Characters outside these ranges (arrows, emoji, box drawing) fall back to the
system font, as they did before.

Font licensed under the SIL Open Font License 1.1 (`OFL.txt`).

## Regenerate

Sources: `ofl/bevietnampro/BeVietnamPro-{Regular,Medium,SemiBold,Bold,ExtraBold}.ttf` from
https://github.com/google/fonts. Needs `pip install fonttools brotli`.

```bash
U="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD,U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+1EA0-1EF9,U+20AB"
for w in Regular Medium SemiBold Bold ExtraBold; do
  pyftsubset "BeVietnamPro-$w.ttf" --unicodes="$U" --flavor=woff2 --no-hinting --desubroutinize \
    --output-file="BeVietnamPro-$w.woff2"
done
```

# Noto Sans Myanmar, Khmer and Thai (self-hosted)

Loaded in `src/components/layout/RootDocument.tsx` with `next/font/local` (`--font-noto-myanmar`,
`--font-noto-khmer`, `--font-noto-thai`) and listed after Be Vietnam Pro in the Tailwind font stacks,
so they only draw the scripts Be Vietnam Pro lacks. Each has `unicode-range` and no preload: a
browser downloads one only on a page that contains that script (the `/my`, `/km`, `/th` pages).

Each file is the variable font pinned to normal width, keeping weights 400–800, cut to its script
block. Sources: `ofl/notosansmyanmar/NotoSansMyanmar[wdth,wght].ttf`,
`ofl/notosanskhmer/NotoSansKhmer[wdth,wght].ttf`, `ofl/notosansthai/NotoSansThai[wdth,wght].ttf`
from https://github.com/google/fonts (SIL Open Font License 1.1, as `OFL.txt`).

```bash
for s in Myanmar Khmer Thai; do
  python3 -m fontTools.varLib.instancer "NotoSans$s[wdth,wght].ttf" wdth=100 wght=400:800 -o "$s.ttf"
done
pyftsubset Myanmar.ttf --unicodes="U+1000-104F,U+200C-200D,U+25CC" --layout-features='*' --flavor=woff2 --output-file=NotoSansMyanmar.woff2
pyftsubset Khmer.ttf --unicodes="U+1780-17FF,U+19E0-19FF,U+200C-200D,U+25CC" --layout-features='*' --flavor=woff2 --output-file=NotoSansKhmer.woff2
pyftsubset Thai.ttf --unicodes="U+0E01-0E5B,U+200C-200D,U+25CC" --layout-features='*' --flavor=woff2 --output-file=NotoSansThai.woff2
```
