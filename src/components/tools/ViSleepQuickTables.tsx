import { calculateSleepTimes, formatClock, type SleepMode } from '@/lib/sleep';

const LATENCY_MINUTES = 15;

const BED_ROWS = [
  { clock: '21:00', label: '21:00 (9h tối)' },
  { clock: '22:00', label: '22:00 (10h tối)' },
  { clock: '22:30', label: '22:30 (10h30 tối)' },
  { clock: '23:00', label: '23:00 (11h tối)' },
  { clock: '23:30', label: '23:30 (11h30 tối)' },
  { clock: '00:00', label: '00:00 (12h đêm)' },
  { clock: '00:30', label: '00:30 (12h30 đêm)' },
  { clock: '01:00', label: '01:00 (1h sáng)' },
] as const;

const WAKE_ROWS = [
  { clock: '05:00', label: '05:00 (5h sáng)' },
  { clock: '05:30', label: '05:30 (5h30 sáng)' },
  { clock: '06:00', label: '06:00 (6h sáng)' },
  { clock: '06:30', label: '06:30 (6h30 sáng)' },
  { clock: '07:00', label: '07:00 (7h sáng)' },
  { clock: '08:00', label: '08:00 (8h sáng)' },
] as const;

const AGE_ROWS = [
  { group: 'Trẻ em (6–12 tuổi)', hours: '9–12 giờ' },
  { group: 'Thanh thiếu niên (13–17 tuổi)', hours: '8–10 giờ' },
  { group: 'Người trưởng thành (từ 18 tuổi)', hours: 'từ 7 giờ trở lên' },
] as const;

const COLUMNS = ['7 giờ', '5 chu kỳ (7 giờ 30)', '8 giờ', '6 chu kỳ (9 giờ)'] as const;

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

function AgeTable() {
  return (
    <div className="mt-6 min-w-0 max-w-full overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white">
      <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
        <caption className="px-4 py-3 text-left text-base font-semibold text-foreground">
          Thời lượng ngủ khuyến nghị theo nhóm tuổi (AASM)
        </caption>
        <thead className="bg-primary-forest/[0.04]">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              Nhóm tuổi
            </th>
            <th scope="col" className="px-4 py-3 font-semibold text-foreground">
              Thời lượng khuyến nghị
            </th>
          </tr>
        </thead>
        <tbody>
          {AGE_ROWS.map((row) => (
            <tr key={row.group} className="border-t border-primary-forest/10">
              <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                {row.group}
              </th>
              <td className="px-4 py-3 text-muted">{row.hours}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Static Vietnamese bedtime and wake-up tables for `/tinh-gio-ngu`. */
export function ViSleepQuickTables() {
  return (
    <section className="mt-10 min-w-0">
      <h2 id="bang-tra-nhanh-gio-ngu" className={headingClass}>
        Bảng tra nhanh giờ đi ngủ và giờ thức dậy
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Mọi hàng trong hai bảng giờ đều tính cho người trưởng thành với 15 phút để chìm vào giấc, rồi các
        mốc 7 giờ, 5 chu kỳ (7 giờ 30), 8 giờ và 6 chu kỳ (9 giờ). 15 phút là giá trị khởi đầu, không phải
        mức trung bình. AASM khuyến nghị người trưởng thành ngủ từ 7 giờ trở lên mỗi đêm.
      </p>
      <ScheduleTable
        caption="Đi ngủ lúc mấy giờ → Dậy lúc mấy giờ (cộng 15 phút để chìm vào giấc)"
        rowHeader="Giờ đi ngủ"
        rows={BED_ROWS}
        mode="bed"
      />
      <ScheduleTable
        caption="Muốn dậy lúc mấy giờ → Nên đi ngủ lúc mấy giờ (cộng 15 phút để chìm vào giấc)"
        rowHeader="Giờ thức dậy"
        rows={WAKE_ROWS}
        mode="wake"
      />
      <AgeTable />
      <p className="mt-4 text-base leading-relaxed text-muted">
        Các mốc giờ chỉ là phép tính: không hứa hẹn bạn sẽ cảm thấy thế nào. Nếu bạn mất 0 phút hoặc một
        khoảng khác để chìm vào giấc, hãy dùng công cụ tính ở trên.
      </p>
    </section>
  );
}
