'use client';

import { useId } from 'react';
import { cn } from '@/lib/cn';

export const fieldClass =
  'h-12 w-full rounded-xl border border-primary-forest/20 bg-white px-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal';
export const labelClass = 'mb-1.5 block text-sm font-semibold text-foreground';

export function Segmented<T extends string>({
  legend,
  value,
  options,
  onChange,
}: {
  legend: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-teal',
              value === option.value
                ? 'border-primary-forest bg-primary-forest text-white'
                : 'border-primary-forest/20 bg-white text-foreground hover:border-primary-forest/50'
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
