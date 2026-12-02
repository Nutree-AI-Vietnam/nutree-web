'use client';

import { useState } from 'react';
import { CM_PER_INCH, inchesToCm, KG_PER_POUND, poundsToKg } from '@/lib/units';

/**
 * Height and weight fields with a metric/imperial switch. The strings are what the visitor typed;
 * `heightCm` and `weightKg` are the same values in metric (NaN while a field is empty or invalid).
 * Switching units converts what is already typed instead of clearing it.
 */
export function useMeasurements(initial: { heightCm: string; weightKg: string }) {
  const [imperial, setImperial] = useState(false);
  const [height, setHeight] = useState(initial.heightCm);
  const [weight, setWeight] = useState(initial.weightKg);

  const switchUnits = (toImperial: boolean) => {
    if (toImperial === imperial) return;
    const h = Number(height);
    const w = Number(weight);
    if (Number.isFinite(h) && h > 0) setHeight(String(Math.round(toImperial ? h / CM_PER_INCH : inchesToCm(h))));
    if (Number.isFinite(w) && w > 0) setWeight(String(Math.round(toImperial ? w / KG_PER_POUND : poundsToKg(w))));
    setImperial(toImperial);
  };

  return {
    imperial,
    switchUnits,
    height,
    setHeight,
    weight,
    setWeight,
    heightCm: imperial ? inchesToCm(Number(height)) : Number(height),
    weightKg: imperial ? poundsToKg(Number(weight)) : Number(weight),
  };
}
