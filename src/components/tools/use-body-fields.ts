'use client';

import { useState } from 'react';
import { CM_PER_INCH, inchesToCm, KG_PER_POUND, poundsToKg } from '@/lib/units';

export type FieldKind = 'length' | 'mass';

const trim = (value: number, digits: number) => String(Math.round(value * 10 ** digits) / 10 ** digits);

/**
 * Several length or weight fields with one metric/imperial switch, for the body measurement
 * tools. `values` are the strings the visitor typed; `metric` has the same numbers in cm or kg
 * (NaN while a field is empty or invalid). Switching units converts what is already typed.
 */
export function useBodyFields<K extends string>(initial: Record<K, { value: string; kind: FieldKind }>) {
  const keys = Object.keys(initial) as K[];
  const [imperial, setImperial] = useState(false);
  const [values, setValues] = useState<Record<K, string>>(
    () => Object.fromEntries(keys.map((key) => [key, initial[key].value])) as Record<K, string>
  );

  const set = (key: K, value: string) => setValues((current) => ({ ...current, [key]: value }));

  const switchUnits = (toImperial: boolean) => {
    if (toImperial === imperial) return;
    setValues((current) => {
      const next = { ...current };
      for (const key of keys) {
        const n = Number(current[key]);
        if (current[key].trim() === '' || !Number.isFinite(n) || n <= 0) continue;
        if (initial[key].kind === 'length') next[key] = trim(toImperial ? n / CM_PER_INCH : inchesToCm(n), 1);
        else next[key] = trim(toImperial ? n / KG_PER_POUND : poundsToKg(n), 0);
      }
      return next;
    });
    setImperial(toImperial);
  };

  const metric = Object.fromEntries(
    keys.map((key) => {
      const n = values[key].trim() === '' ? Number.NaN : Number(values[key]);
      const converted = initial[key].kind === 'length' ? (imperial ? inchesToCm(n) : n) : imperial ? poundsToKg(n) : n;
      return [key, converted];
    })
  ) as Record<K, number>;

  return { imperial, switchUnits, values, set, metric };
}
