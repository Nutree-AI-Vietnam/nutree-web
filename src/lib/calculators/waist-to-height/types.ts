import type { WaistToHeightBand } from '../../waist-to-height';
import type { PageCopy } from '../types';

export interface WaistToHeightCopy extends PageCopy {
  form: {
    legend: string;
    /** Label of the unit switch: centimetres and inches. */
    unitMetric: string;
    unitImperial: string;
    waist: string;
    height: string;
    measureTitle: string;
    /** NICE's steps for measuring the waist, in order. */
    measureSteps: string[];
    outOfRange: string;
  };
  result: {
    title: string;
    ratio: string;
    band: string;
    /** Name of each band and what NICE says it indicates. The ratio range is part of `label`. */
    bands: Record<WaistToHeightBand, { label: string; text: string }>;
    /** NICE's plain message: keep your waist to less than half your height. */
    message: string;
    /** "Half of your height is X": the waist at which the ratio reaches 0.5. */
    halfHeight: (value: string, unit: string) => string;
    /** Who NICE says the bands can be used for. */
    appliesTo: string;
  };
}
