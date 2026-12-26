'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { FOOD_LOCALE_COPY } from '@/lib/food-db/locale-copy';
import { foodItemPath, type FoodCategory, type FoodItem, type FoodLocale } from '@/lib/food-db/types';

interface FoodDatabaseHubProps {
  locale: FoodLocale;
  foods: readonly FoodItem[];
}

const CATEGORIES: readonly FoodCategory[] = [
  'dishes',
  'protein',
  'carbs',
  'fruits-veg',
  'drinks-snacks',
];

export function FoodDatabaseHub({ locale, foods }: FoodDatabaseHubProps) {
  const copy = FOOD_LOCALE_COPY[locale];
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return foods.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.servingLabel.toLowerCase().includes(q)
      );
    });
  }, [foods, query, selectedCategory]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-primary-forest/10 bg-white p-5 shadow-sm sm:p-6">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={copy.searchPlaceholder}
          aria-label={copy.searchPlaceholder}
          className="w-full rounded-2xl border border-primary-forest/15 bg-[#FAFCFB] px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary-teal focus:outline-none"
        />

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={
              selectedCategory === 'all'
                ? 'rounded-full bg-primary-forest px-4 py-1.5 text-xs font-bold text-white'
                : 'rounded-full border border-primary-forest/15 bg-[#FAFCFB] px-4 py-1.5 text-xs font-semibold text-primary-forest hover:border-primary-teal'
            }
          >
            {copy.allCategories} ({foods.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = foods.filter((f) => f.category === cat).length;
            if (count === 0) return null;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={
                  active
                    ? 'rounded-full bg-primary-forest px-4 py-1.5 text-xs font-bold text-white'
                    : 'rounded-full border border-primary-forest/15 bg-[#FAFCFB] px-4 py-1.5 text-xs font-semibold text-primary-forest hover:border-primary-teal'
                }
              >
                {copy.categories[cat]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <Link
            key={item.slug}
            href={foodItemPath(locale, item.slug)}
            className="group flex flex-col justify-between rounded-2xl border border-primary-forest/10 bg-white p-5 shadow-sm transition-colors hover:border-primary-teal"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-base font-bold text-foreground group-hover:text-primary-forest">
                  {item.name}
                </h2>
                <span className="shrink-0 rounded-full bg-[#EEF4F0] px-2.5 py-0.5 text-xs font-extrabold tabular-nums text-primary-forest">
                  {item.kcal} kcal
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">{item.servingLabel}</p>
            </div>
            <div className="mt-4 flex items-center gap-3 border-t border-primary-forest/10 pt-3 text-xs tabular-nums text-muted">
              <span>
                P: <strong className="text-foreground">{item.proteinG}g</strong>
              </span>
              <span>
                C: <strong className="text-foreground">{item.carbsG}g</strong>
              </span>
              <span>
                F: <strong className="text-foreground">{item.fatG}g</strong>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
