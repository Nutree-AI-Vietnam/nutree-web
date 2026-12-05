'use client';

import { useEffect, useState } from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { HomeLanguage } from '@/lib/intl-languages';
import { formatDartDecimal, formatDartNumber } from './dart-tokens';

interface AnimatedNumberProps {
  value: number;
  language: HomeLanguage;
  decimals?: number;
  className?: string;
}

/**
 * Spring-interpolated tabular number readout for live Dart widgets.
 * Initial state matches SSR output exactly to prevent hydration mismatches,
 * and falls back to instant updates when prefers-reduced-motion is enabled.
 */
export function AnimatedNumber({
  value,
  language,
  decimals = 0,
  className,
}: AnimatedNumberProps) {
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(value);
  const spring = useSpring(motionValue, {
    stiffness: 190,
    damping: 26,
    mass: 0.65,
  });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reduceMotion) {
      motionValue.jump(value);
      setDisplay(value);
      return;
    }
    motionValue.set(value);
  }, [value, reduceMotion, motionValue]);

  useEffect(() => {
    return spring.on('change', (latest) => {
      setDisplay(latest);
    });
  }, [spring]);

  const formatted =
    decimals > 0
      ? formatDartDecimal(display, language, decimals)
      : formatDartNumber(display, language);

  return <span className={cn('tabular-nums', className)}>{formatted}</span>;
}
