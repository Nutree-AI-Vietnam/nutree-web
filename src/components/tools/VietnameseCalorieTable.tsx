'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  DISH_GROUP_LABELS,
  VN_CALORIE_TABLE_ENTRIES,
  type DishGroup,
} from '@/lib/vn-calorie-table';

const GROUPS: Array<DishGroup | 'all'> = ['all', 'sang', 'bun-pho', 'com', 'an-vat'];

function foldVietnamese(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export function VietnameseCalorieTable() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<DishGroup | 'all'>('all');
  const [sort, setSort] = useState<'asc' | 'desc'>('asc');

  const rows = useMemo(() => {
    const q = foldVietnamese(query.trim());
    return VN_CALORIE_TABLE_ENTRIES.filter((item) => {
      if (group !== 'all' && item.group !== group) return false;
      if (!q) return true;
      return foldVietnamese(`${item.name} ${item.serving}`).includes(q);
    }).sort((a, b) => (sort === 'asc' ? a.kcal - b.kcal : b.kcal - a.kcal));
  }, [query, group, sort]);

  return (
    <div className="rounded-3xl border border-primary-forest/10 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <label htmlFor="dish-search" className="sr-only">
            Tìm món ăn Việt Nam
          </label>
          <input
            id="dish-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm nhanh: phở bò, bún chả, cơm tấm, trà sữa..."
            className="w-full rounded-xl border border-primary-forest/15 bg-[#FAFCFB] px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 focus:border-primary-teal focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted">Sắp xếp:</span>
          <button
            type="button"
            onClick={() => setSort('asc')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              sort === 'asc'
                ? 'bg-primary-forest text-white'
                : 'border border-primary-forest/15 text-foreground hover:bg-primary-forest/5'
            }`}
          >
            Calo thấp → cao
          </button>
          <button
            type="button"
            onClick={() => setSort('desc')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              sort === 'desc'
                ? 'bg-primary-forest text-white'
                : 'border border-primary-forest/15 text-foreground hover:bg-primary-forest/5'
            }`}
          >
            Calo cao → thấp
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {GROUPS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setGroup(item)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              group === item
                ? 'bg-primary-teal text-white'
                : 'bg-[#EEF4F0] text-primary-forest hover:bg-primary-forest/10'
            }`}
          >
            {DISH_GROUP_LABELS[item]}
          </button>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-primary-forest/10 text-xs uppercase tracking-wide text-muted">
              <th className="py-3 pr-4 font-semibold">Món ăn</th>
              <th className="py-3 pr-4 font-semibold">Khẩu phần minh họa</th>
              <th className="py-3 pr-4 text-right font-semibold">Calo</th>
              <th className="py-3 text-right font-semibold">Chi tiết</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary-forest/10">
            {rows.map((dish) => (
              <tr key={dish.id} className="hover:bg-[#FAFCFB]">
                <td className="py-3.5 pr-4 font-semibold text-foreground">{dish.name}</td>
                <td className="py-3.5 pr-4 text-muted">{dish.serving}</td>
                <td className="py-3.5 pr-4 text-right font-bold tabular-nums text-primary-forest">
                  {dish.kcal} kcal
                </td>
                <td className="py-3.5 text-right">
                  <Link
                    href={dish.post}
                    className="font-medium text-primary-emerald underline decoration-primary-teal/60 underline-offset-2 hover:text-primary-forest"
                  >
                    Xem nguồn →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="py-8 text-center text-sm text-muted">
            Chưa tìm thấy món khớp từ khóa. Thử tìm với tên ngắn hơn như “phở”, “bún”, “cơm” hoặc “bánh mì”.
          </p>
        )}
      </div>
    </div>
  );
}
