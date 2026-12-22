import { calculateSleepTimes, formatClock, type SleepMode } from '@/lib/sleep';

const LATENCY_MINUTES = 15;

const BED_ROWS = [
  { clock: '22:00', label: '22:00 (10 p. m.)' },
  { clock: '22:30', label: '22:30 (10:30 p. m.)' },
  { clock: '23:00', label: '23:00 (11 p. m.)' },
  { clock: '23:30', label: '23:30 (11:30 p. m.)' },
  { clock: '00:00', label: '00:00 (12 a. m.)' },
  { clock: '01:00', label: '01:00 (1 a. m.)' },
] as const;

const WAKE_ROWS = [
  { clock: '05:00', label: '05:00 (5 a. m.)' },
  { clock: '05:30', label: '05:30 (5:30 a. m.)' },
  { clock: '06:00', label: '06:00 (6 a. m.)' },
  { clock: '06:30', label: '06:30 (6:30 a. m.)' },
  { clock: '07:00', label: '07:00 (7 a. m.)' },
  { clock: '08:00', label: '08:00 (8 a. m.)' },
] as const;

const COLUMNS = ['7 h', '5 ciclos (7 h 30)', '8 h', '6 ciclos (9 h)'] as const;

const headingClass = 'scroll-mt-6 font-display text-2xl font-bold text-foreground';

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
  rows,
  mode,
}: {
  caption: string;
  rowHeader: string;
  rows: ReadonlyArray<{ clock: string; label: string }>;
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
          {rows.map((row) => (
            <tr key={row.clock} className="border-t border-primary-forest/10">
              <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                {row.label}
              </th>
              {scheduleTimes(mode, row.clock).map((time, index) => (
                <td key={`${row.clock}-${COLUMNS[index]}`} className="px-4 py-3 tabular-nums text-muted">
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

/** Static Spanish bedtime and wake-up tables for `/es/sleep-calculator`. */
export function EsSleepQuickTables() {
  return (
    <section className="mt-10 min-w-0">
      <h2 id="horarios-rapidos" className={headingClass}>
        Horarios rápidos: a qué hora despertar y a qué hora acostarte
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Si te acuestas ahora, suma 15 minutos para dormirte y luego 7 h, 7 h 30 (5 ciclos), 8 h o 9 h (6
        ciclos). Esos 15 minutos son un valor inicial, no un promedio. La AASM recomienda 7 o más horas
        para adultos; 5 o 6 ciclos de 90 minutos (NHLBI) son 7 h 30 o 9 h.
      </p>
      <ScheduleTable
        caption="Si te acuestas a las… (con 15 min para dormirte)"
        rowHeader="Hora al acostarte"
        rows={BED_ROWS}
        mode="bed"
      />
      <ScheduleTable
        caption="Si te levantas a las… (con 15 min para dormirte)"
        rowHeader="Hora de despertar"
        rows={WAKE_ROWS}
        mode="wake"
      />
      <p className="mt-4 text-base leading-relaxed text-muted">
        Estas horas son solo aritmética: no prometen cómo te sentirás. Si tardas 0 minutos u otro tiempo
        en dormirte, usa la calculadora de arriba.
      </p>
    </section>
  );
}
