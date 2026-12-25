import { SLEEP_EN } from '@/lib/calculators/sleep/en';
import {
  AGE_GROUPS,
  calculateSleepTimes,
  formatClock,
  parseClock,
  RECOMMENDATIONS,
  type AgeGroup,
  type SleepMode,
} from '@/lib/sleep';

const LATENCY_MINUTES = 15;

const BED_CLOCKS = ['21:00', '22:00', '22:30', '23:00', '23:30', '00:00', '00:30', '01:00'] as const;
const WAKE_CLOCKS = ['05:00', '05:30', '06:00', '06:30', '07:00', '08:00'] as const;

const COLUMNS = ['7 h', '5 cycles (7 h 30)', '8 h', '6 cycles (9 h)'] as const;

const headingClass = 'scroll-mt-6 font-display text-2xl font-bold text-foreground';

function clockLabel(clock: string): string {
  const minutes = parseClock(clock);
  if (minutes === null) {
    throw new Error(`Invalid clock ${clock}`);
  }
  return formatClock(minutes, true);
}

function recommendedHours(group: AgeGroup): string {
  const { minHours, maxHours } = RECOMMENDATIONS[group];
  return maxHours === null ? `${minHours} or more hours` : `${minHours} to ${maxHours} hours`;
}

function scheduleTimes(mode: SleepMode, clock: string): [string, string, string, string] {
  const result = calculateSleepTimes({
    ageGroup: 'adult',
    mode,
    clock,
    latencyMinutes: LATENCY_MINUTES,
  });
  if (!result) {
    throw new Error(`No sleep times for ${mode} ${clock}`);
  }
  const hours = Object.fromEntries(result.durations.map((option) => [option.hours, formatClock(option.time, true)]));
  const cycles = Object.fromEntries(result.cycles.map((option) => [option.cycles, formatClock(option.time, true)]));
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
  mode,
}: {
  caption: string;
  rowHeader: string;
  clocks: ReadonlyArray<string>;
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
            {COLUMNS.map((column) => (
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
                {clockLabel(clock)}
              </th>
              {scheduleTimes(mode, clock).map((time, index) => (
                <td key={`${clock}-${COLUMNS[index]}`} className="px-4 py-3 tabular-nums text-muted">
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

function AgeTable() {
  return (
    <div className="mt-6 min-w-0 max-w-full overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white">
      <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
        <caption className="px-4 py-3 text-left text-base font-semibold text-foreground">
          Recommended sleep duration by age group (AASM)
        </caption>
        <thead className="bg-primary-forest/[0.04]">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              Age group
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              Recommended duration
            </th>
          </tr>
        </thead>
        <tbody>
          {AGE_GROUPS.map((group) => (
            <tr key={group} className="border-t border-primary-forest/10">
              <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                {SLEEP_EN.form.ageGroups[group].label}
              </th>
              <td className="px-4 py-3 text-muted">{recommendedHours(group)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Static English bedtime and wake-up tables for `/en/sleep-calculator`. */
export function EnSleepQuickTables() {
  return (
    <section className="mt-10 min-w-0">
      <h2 id="sleep-quick-reference" className={headingClass}>
        Sleep calculator quick-reference tables
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">
        If you go to bed now, add 15 minutes to fall asleep, then 7 hours, 5 cycles (7 hours 30
        minutes), 8 hours, or 6 cycles (9 hours). A cycle is counted as 90 minutes. Those 15 minutes
        are a starting value, not an average. The AASM recommends 7 or more hours of sleep a night
        for adults.
      </p>
      <ScheduleTable
        caption="If you go to bed at… (with 15 minutes to fall asleep)"
        rowHeader="Bedtime"
        clocks={BED_CLOCKS}
        mode="bed"
      />
      <ScheduleTable
        caption="If you wake up at… (with 15 minutes to fall asleep)"
        rowHeader="Wake-up time"
        clocks={WAKE_CLOCKS}
        mode="wake"
      />
      <p className="mt-4 text-base leading-relaxed text-muted">
        These times are arithmetic only: they do not promise how you will feel. If you take 0 minutes
        or another time to fall asleep, use the calculator above.
      </p>
      <h2 id="sleep-by-age" className={`${headingClass} mt-10`}>
        Recommended sleep by age
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Children aged 6 to 12 are recommended 9 to 12 hours of sleep, teenagers aged 13 to 17 are
        recommended 8 to 10 hours, and adults aged 18 and over are recommended 7 or more hours, from
        the AASM statements this page already uses.
      </p>
      <AgeTable />
    </section>
  );
}
