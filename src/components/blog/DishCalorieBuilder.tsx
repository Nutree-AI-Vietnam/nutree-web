'use client';

import { useMemo, useState } from 'react';
import type { BlogLocale } from '@/lib/blog-locales';
import { cn } from '@/lib/cn';
import { SITE_CONFIG } from '@/lib/constants';

export interface DishCalorieBuilderProps {
  /** Dish name shown in the widget heading, e.g. "Cơm tấm" or "Beef pho". */
  dish: string;
  /** Description of the base serving, e.g. "200 g cơm trắng". */
  base: string;
  /** Calories of the base serving (plain number string for MDX compatibility). */
  baseKcal: string;
  /** Optional base macros as "protein,carbs,fat" in grams, e.g. "5.4,56.4,0.6". */
  baseMacros?: string;
  /**
   * Semicolon-separated list of toggleable parts/toppings:
   * "Label|kcal|protein,carbs,fat|defaultOn(0 or 1)"
   * Macros and defaultOn are optional.
   */
  items: string;
  /** Optional source or estimate note displayed at the bottom of the card. */
  note?: string;
  locale?: BlogLocale;
}

interface ParsedMacros {
  protein: number;
  carbs: number;
  fat: number;
}

interface ParsedItem {
  id: string;
  label: string;
  kcal: number;
  macros: ParsedMacros | null;
  defaultOn: boolean;
}

interface LocaleCopy {
  eyebrow: string;
  title: (dish: string) => string;
  portionLabel: string;
  portions: [string, string, string];
  partsLabel: string;
  baseLabel: string;
  protein: string;
  carbs: string;
  fat: string;
  reset: string;
  cta: string;
  defaultNote: string;
  numberLocale: string;
}

const COPY: Record<BlogLocale, LocaleCopy> = {
  vi: {
    eyebrow: 'Ước tính nhanh khẩu phần của bạn',
    title: (dish) => `Tự tính calo ${dish}`,
    portionLabel: 'Cỡ phần nền',
    portions: ['Nhỏ (0,75×)', 'Vừa (1×)', 'Lớn (1,3×)'],
    partsLabel: 'Chọn thành phần / topping',
    baseLabel: 'Phần nền',
    protein: 'Đạm',
    carbs: 'Carb',
    fat: 'Chất béo',
    reset: 'Đặt lại',
    cta: 'Chụp ảnh bữa thật để Nutree tính chính xác hơn →',
    defaultNote: 'Số liệu ước tính theo bảng thành phần trong bài; khẩu phần thực tế thay đổi theo từng quán.',
    numberLocale: 'vi-VN',
  },
  en: {
    eyebrow: 'Interactive portion estimator',
    title: (dish) => `Estimate your ${dish} calories`,
    portionLabel: 'Base portion',
    portions: ['Small (0.75×)', 'Medium (1×)', 'Large (1.3×)'],
    partsLabel: 'Toggle parts & toppings',
    baseLabel: 'Base',
    protein: 'Protein',
    carbs: 'Carbs',
    fat: 'Fat',
    reset: 'Reset',
    cta: 'Snap your real meal with Nutree for a closer estimate →',
    defaultNote: 'Estimates follow the sourced figures in this article; real portions vary by shop.',
    numberLocale: 'en-US',
  },
  ja: {
    eyebrow: 'カロリー目安シミュレーター',
    title: (dish) => `${dish}のカロリーを計算`,
    portionLabel: '基本の量',
    portions: ['少なめ (0.75×)', '普通 (1×)', '大盛り (1.3×)'],
    partsLabel: '具材・トッピングを選ぶ',
    baseLabel: 'ベース',
    protein: 'たんぱく質',
    carbs: '炭水化物',
    fat: '脂質',
    reset: 'リセット',
    cta: 'Nutreeで実物の写真を撮影して記録する →',
    defaultNote: '記事内の出典データに基づく目安です。実際の量は店舗や調理法で変わります。',
    numberLocale: 'ja-JP',
  },
  es: {
    eyebrow: 'Estimador interactivo de porciones',
    title: (dish) => `Calcula las calorías de ${dish}`,
    portionLabel: 'Porción base',
    portions: ['Pequeña (0,75×)', 'Mediana (1×)', 'Grande (1,3×)'],
    partsLabel: 'Elige ingredientes y extras',
    baseLabel: 'Base',
    protein: 'Proteína',
    carbs: 'Carbohidratos',
    fat: 'Grasa',
    reset: 'Restablecer',
    cta: 'Escanea tu plato real con Nutree →',
    defaultNote: 'Estimación basada en las fuentes del artículo; las porciones reales varían según la receta.',
    numberLocale: 'es-ES',
  },
  fr: {
    eyebrow: 'Estimateur de portion interactif',
    title: (dish) => `Estimer les calories : ${dish}`,
    portionLabel: 'Portion de base',
    portions: ['Petite (0,75×)', 'Moyenne (1×)', 'Grande (1,3×)'],
    partsLabel: 'Choisir les garnitures',
    baseLabel: 'Base',
    protein: 'Protéines',
    carbs: 'Glucides',
    fat: 'Lipides',
    reset: 'Réinitialiser',
    cta: 'Photographiez votre vrai plat avec Nutree →',
    defaultNote: 'Estimation issue des sources de l’article ; les portions réelles varient selon la préparation.',
    numberLocale: 'fr-FR',
  },
  de: {
    eyebrow: 'Interaktiver Portionsrechner',
    title: (dish) => `Kalorien berechnen: ${dish}`,
    portionLabel: 'Basisportion',
    portions: ['Klein (0,75×)', 'Mittel (1×)', 'Groß (1,3×)'],
    partsLabel: 'Zutaten & Extras wählen',
    baseLabel: 'Basis',
    protein: 'Protein',
    carbs: 'Kohlenhydrate',
    fat: 'Fett',
    reset: 'Zurücksetzen',
    cta: 'Eigene Mahlzeit mit Nutree per Foto erfassen →',
    defaultNote: 'Schätzung auf Basis der Quellen im Artikel; tatsächliche Portionen variieren je nach Zubereitung.',
    numberLocale: 'de-DE',
  },
  zh: {
    eyebrow: '交互式份量热量估算',
    title: (dish) => `估算你的${dish}热量`,
    portionLabel: '基础份量',
    portions: ['小份 (0.75×)', '标准 (1×)', '大份 (1.3×)'],
    partsLabel: '选择配料与加量',
    baseLabel: '基础',
    protein: '蛋白质',
    carbs: '碳水',
    fat: '脂肪',
    reset: '重置',
    cta: '用 Nutree 拍下真实餐食估算热量 →',
    defaultNote: '基于文中来源数据估算，实际热量会因餐厅配方与份量而异。',
    numberLocale: 'zh-Hans-CN',
  },
};

const PORTION_FACTORS = [0.75, 1, 1.3] as const;

function parseNumber(raw: string | undefined): number {
  const n = Number(raw?.trim());
  return Number.isFinite(n) ? n : 0;
}

function parseMacros(raw: string | undefined): ParsedMacros | null {
  if (!raw?.trim()) return null;
  const parts = raw.split(',').map((s) => Number(s.trim()));
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  return { protein: parts[0], carbs: parts[1], fat: parts[2] };
}

function parseItems(raw: string): ParsedItem[] {
  return raw
    .split(';')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry, index) => {
      const [labelPart, kcalPart, macrosPart, defaultPart] = entry.split('|');
      return {
        id: `item-${index}`,
        label: (labelPart ?? '').trim(),
        kcal: parseNumber(kcalPart),
        macros: parseMacros(macrosPart),
        defaultOn: (defaultPart ?? '').trim() === '1',
      };
    })
    .filter((item) => item.label.length > 0);
}

/**
 * Interactive dish calorie & macro estimator embedded inside MDX food-calorie posts.
 * All props use plain double-quoted strings so they pass the blog MDX validator without `{}`.
 */
export function DishCalorieBuilder({
  dish,
  base,
  baseKcal,
  baseMacros,
  items,
  note,
  locale = 'vi',
}: DishCalorieBuilderProps) {
  const copy = COPY[locale];
  const parsedBaseKcal = useMemo(() => parseNumber(baseKcal), [baseKcal]);
  const parsedBaseMacros = useMemo(() => parseMacros(baseMacros), [baseMacros]);
  const parsedItems = useMemo(() => parseItems(items), [items]);

  const initialSelected = useMemo(
    () => parsedItems.filter((item) => item.defaultOn).map((item) => item.id),
    [parsedItems]
  );

  const [portionIdx, setPortionIdx] = useState<0 | 1 | 2>(1);
  const [selectedIds, setSelectedIds] = useState<string[]>(initialSelected);

  const factor = PORTION_FACTORS[portionIdx];
  const scaledBaseKcal = Math.round(parsedBaseKcal * factor);

  const totals = useMemo(() => {
    const selectedSet = new Set(selectedIds);
    let kcal = scaledBaseKcal;
    let hasMacros = parsedBaseMacros !== null;
    let protein = parsedBaseMacros ? parsedBaseMacros.protein * factor : 0;
    let carbs = parsedBaseMacros ? parsedBaseMacros.carbs * factor : 0;
    let fat = parsedBaseMacros ? parsedBaseMacros.fat * factor : 0;

    for (const item of parsedItems) {
      if (!selectedSet.has(item.id)) continue;
      kcal += item.kcal;
      if (item.macros) {
        hasMacros = true;
        protein += item.macros.protein;
        carbs += item.macros.carbs;
        fat += item.macros.fat;
      }
    }

    return {
      kcal: Math.max(0, Math.round(kcal)),
      hasMacros,
      protein: Math.max(0, Math.round(protein)),
      carbs: Math.max(0, Math.round(carbs)),
      fat: Math.max(0, Math.round(fat)),
    };
  }, [factor, parsedBaseMacros, parsedItems, scaledBaseKcal, selectedIds]);

  const macroSum = totals.protein + totals.carbs + totals.fat;
  const isDirty =
    portionIdx !== 1 ||
    selectedIds.length !== initialSelected.length ||
    selectedIds.some((id) => !initialSelected.includes(id));

  const formatInt = (n: number) => n.toLocaleString(copy.numberLocale);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleReset = () => {
    setPortionIdx(1);
    setSelectedIds(initialSelected);
  };

  return (
    <section
      aria-label={copy.title(dish)}
      className="not-prose my-8 overflow-hidden rounded-3xl border border-primary-forest/15 bg-gradient-to-br from-white via-[#F6FBF9] to-primary-teal/[0.06] p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/80 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-emerald">{copy.eyebrow}</p>
          <h3 className="mt-1 font-display text-xl font-bold text-foreground sm:text-2xl">{copy.title(dish)}</h3>
          <p className="mt-1 text-sm text-muted">
            {copy.baseLabel}: {base} ({formatInt(scaledBaseKcal)} kcal)
          </p>
        </div>

        <div className="flex flex-col items-end">
          <div className="flex items-baseline gap-1.5 rounded-2xl bg-primary-forest px-4 py-2 text-white shadow-sm">
            <span className="font-display text-3xl font-bold tabular-nums leading-none">{formatInt(totals.kcal)}</span>
            <span className="text-sm font-medium text-white/80">kcal</span>
          </div>
          {isDirty && (
            <button
              type="button"
              onClick={handleReset}
              className="mt-1.5 text-xs font-medium text-muted underline decoration-border underline-offset-2 transition-colors hover:text-primary-forest"
            >
              {copy.reset}
            </button>
          )}
        </div>
      </div>

      {totals.hasMacros && macroSum > 0 && (
        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm tabular-nums">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary-forest" />
              {copy.protein}: <strong>{formatInt(totals.protein)} g</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary-teal" />
              {copy.carbs}: <strong>{formatInt(totals.carbs)} g</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              {copy.fat}: <strong>{formatInt(totals.fat)} g</strong>
            </span>
          </div>
          <div
            aria-hidden="true"
            className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-primary-forest/10"
          >
            <span
              className="bg-primary-forest transition-all duration-300"
              style={{ width: `${(totals.protein / macroSum) * 100}%` }}
            />
            <span
              className="bg-primary-teal transition-all duration-300"
              style={{ width: `${(totals.carbs / macroSum) * 100}%` }}
            />
            <span
              className="bg-amber-500 transition-all duration-300"
              style={{ width: `${(totals.fat / macroSum) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{copy.portionLabel}</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {copy.portions.map((label, idx) => {
            const active = portionIdx === idx;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => setPortionIdx(idx as 0 | 1 | 2)}
                className={cn(
                  'rounded-xl border px-3 py-2 text-center text-xs font-semibold transition-all sm:text-sm',
                  active
                    ? 'border-primary-forest bg-primary-forest text-white shadow-sm'
                    : 'border-border bg-white text-foreground/80 hover:border-primary-teal/60 hover:text-primary-forest'
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {parsedItems.length > 0 && (
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{copy.partsLabel}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {parsedItems.map((item) => {
              const active = selectedIds.includes(item.id);
              const kcalPrefix = item.kcal >= 0 ? '+' : '';
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleItem(item.id)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-left text-sm font-medium transition-all',
                    active
                      ? 'border-primary-teal bg-primary-teal/15 text-primary-forest ring-1 ring-primary-teal/30'
                      : 'border-border bg-white text-foreground/80 hover:border-primary-teal/50 hover:text-foreground'
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex h-4 w-4 shrink-0 items-center justify-center rounded-md border text-[11px] font-bold',
                      active
                        ? 'border-primary-forest bg-primary-forest text-white'
                        : 'border-border bg-background text-transparent'
                    )}
                  >
                    ✓
                  </span>
                  <span>{item.label}</span>
                  <span className="tabular-nums text-xs font-semibold text-primary-emerald">
                    {kcalPrefix}
                    {formatInt(item.kcal)} kcal
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-col gap-2 border-t border-border/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">{note || copy.defaultNote}</p>
        <a
          href={SITE_CONFIG.quizUrl}
          className="inline-flex shrink-0 items-center text-xs font-semibold text-primary-forest underline decoration-primary-teal decoration-2 underline-offset-4 transition-colors hover:text-primary-emerald sm:text-sm"
        >
          {copy.cta}
        </a>
      </div>
    </section>
  );
}
