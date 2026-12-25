import {
  AGE_GROUPS,
  calculateSleepTimes,
  formatClock,
  RECOMMENDATIONS,
  type AgeGroup,
  type SleepMode,
} from '@/lib/sleep';
import type { SleepCopy } from '@/lib/calculators/sleep/types';

export const SLEEP_QUICK_LATENCY_MINUTES = 15;

export const SLEEP_QUICK_BED_CLOCKS = ['21:00', '22:00', '22:30', '23:00', '23:30', '00:00', '00:30', '01:00'] as const;
export const SLEEP_QUICK_WAKE_CLOCKS = ['05:00', '05:30', '06:00', '06:30', '07:00', '08:00'] as const;

const headingClass = 'scroll-mt-6 font-display text-2xl font-bold text-foreground';

export interface SleepQuickTablesCopy {
  headingId: string;
  heading: string;
  intro: string;
  columns: readonly [string, string, string, string];
  bedCaption: string;
  bedRowHeader: string;
  wakeCaption: string;
  wakeRowHeader: string;
  bedLabels: Record<(typeof SLEEP_QUICK_BED_CLOCKS)[number], string>;
  wakeLabels: Record<(typeof SLEEP_QUICK_WAKE_CLOCKS)[number], string>;
  ageCaption: string;
  ageGroupHeader: string;
  ageHoursHeader: string;
  formatAgeHours: (group: AgeGroup) => string;
  footnote: string;
  sleepCopy: SleepCopy;
}

export function recommendedHoursFromAasm(
  group: AgeGroup,
  labels: { orMore: (hours: number) => string; range: (min: number, max: number) => string },
): string {
  const { minHours, maxHours } = RECOMMENDATIONS[group];
  return maxHours === null ? labels.orMore(minHours) : labels.range(minHours, maxHours);
}

function scheduleTimes(mode: SleepMode, clock: string): [string, string, string, string] {
  const result = calculateSleepTimes({
    ageGroup: 'adult',
    mode,
    clock,
    latencyMinutes: SLEEP_QUICK_LATENCY_MINUTES,
  });
  if (!result) {
    throw new Error(`No sleep times for ${mode} ${clock}`);
  }
  const hours = Object.fromEntries(result.durations.map((option) => [option.hours, formatClock(option.time, false)]));
  const cycles = Object.fromEntries(result.cycles.map((option) => [option.cycles, formatClock(option.time, false)]));
  const seven = hours[7];
  const fiveCycles = cycles[5];
  const eight = hours[8];
  const sixCycles = cycles[6];
  if (!seven || !fiveCycles || !eight || !sixCycles) {
    throw new Error(`Incomplete sleep times for ${mode} ${clock}`);
  }
  return [seven, fiveCycles, eight, sixCycles];
}

function ScheduleTable({
  caption,
  rowHeader,
  clocks,
  labels,
  columns,
  mode,
}: {
  caption: string;
  rowHeader: string;
  clocks: ReadonlyArray<string>;
  labels: Record<string, string>;
  columns: readonly [string, string, string, string];
  mode: SleepMode;
}) {
  return (
    <div className="mt-6 min-w-0 max-w-full overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <caption className="px-4 py-3 text-left text-base font-semibold text-foreground">{caption}</caption>
        <thead className="bg-primary-forest/[0.04]">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              {rowHeader}
            </th>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-semibold text-foreground">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {clocks.map((clock) => (
            <tr key={clock} className="border-t border-primary-forest/10">
              <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                {labels[clock]}
              </th>
              {scheduleTimes(mode, clock).map((time, index) => (
                <td key={`${clock}-${columns[index]}`} className="px-4 py-3 tabular-nums text-muted">
                  {time}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AgeTable({ copy }: { copy: SleepQuickTablesCopy }) {
  return (
    <div className="mt-6 min-w-0 max-w-full overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white">
      <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
        <caption className="px-4 py-3 text-left text-base font-semibold text-foreground">{copy.ageCaption}</caption>
        <thead className="bg-primary-forest/[0.04]">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              {copy.ageGroupHeader}
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              {copy.ageHoursHeader}
            </th>
          </tr>
        </thead>
        <tbody>
          {AGE_GROUPS.map((group) => (
            <tr key={group} className="border-t border-primary-forest/10">
              <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                {copy.sleepCopy.form.ageGroups[group].label}
              </th>
              <td className="px-4 py-3 text-muted">{copy.formatAgeHours(group)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Shared 24-hour bedtime, wake-up, and AASM tables for one locale. */
export function SleepQuickTables({ copy }: { copy: SleepQuickTablesCopy }) {
  return (
    <section className="mt-10 min-w-0">
      <h2 id={copy.headingId} className={headingClass}>
        {copy.heading}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{copy.intro}</p>
      <ScheduleTable
        caption={copy.bedCaption}
        rowHeader={copy.bedRowHeader}
        clocks={SLEEP_QUICK_BED_CLOCKS}
        labels={copy.bedLabels}
        columns={copy.columns}
        mode="bed"
      />
      <ScheduleTable
        caption={copy.wakeCaption}
        rowHeader={copy.wakeRowHeader}
        clocks={SLEEP_QUICK_WAKE_CLOCKS}
        labels={copy.wakeLabels}
        columns={copy.columns}
        mode="wake"
      />
      <AgeTable copy={copy} />
      <p className="mt-4 text-base leading-relaxed text-muted">{copy.footnote}</p>
    </section>
  );
}
