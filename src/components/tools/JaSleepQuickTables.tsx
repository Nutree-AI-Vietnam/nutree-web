import { SLEEP_JA } from '@/lib/calculators/sleep/ja';
import { recommendedHoursFromAasm, SleepQuickTables } from '@/components/tools/sleepQuickTablesShared';

const BED_LABELS = {
  '21:00': '21:00 (21時)',
  '22:00': '22:00 (22時)',
  '22:30': '22:30 (22時30分)',
  '23:00': '23:00 (23時)',
  '23:30': '23:30 (23時30分)',
  '00:00': '00:00 (0時)',
  '00:30': '00:30 (0時30分)',
  '01:00': '01:00 (1時)',
} as const;

const WAKE_LABELS = {
  '05:00': '05:00 (5時)',
  '05:30': '05:30 (5時30分)',
  '06:00': '06:00 (6時)',
  '06:30': '06:30 (6時30分)',
  '07:00': '07:00 (7時)',
  '08:00': '08:00 (8時)',
} as const;

/** Static Japanese bedtime and wake-up tables for `/ja/sleep-calculator`. */
export function JaSleepQuickTables() {
  return (
    <SleepQuickTables
      copy={{
        headingId: 'sleep-quick-reference',
        heading: '就寝時刻と起床時刻の早見表',
        intro:
          '今から横になるなら、寝つくまでの15分を足し、さらに7時間、5周期（7時間30分）、8時間、または6周期（9時間）を足します。1周期は90分です。15分は初期値で平均ではありません。AASMは成人に1晩7時間以上を推奨しています。',
        columns: ['7時間', '5周期（7時間30分）', '8時間', '6周期（9時間）'],
        bedCaption: '就寝が…のとき（寝つくまでの15分を含む）',
        bedRowHeader: '就寝時刻',
        wakeCaption: '起床が…のとき（寝つくまでの15分を含む）',
        wakeRowHeader: '起床時刻',
        bedLabels: BED_LABELS,
        wakeLabels: WAKE_LABELS,
        ageCaption: '年齢区分ごとの推奨睡眠時間（AASM）',
        ageGroupHeader: '年齢区分',
        ageHoursHeader: '推奨時間',
        formatAgeHours: (group) =>
          recommendedHoursFromAasm(group, {
            orMore: (hours) => `${hours}時間以上`,
            range: (min, max) => `${min}〜${max}時間`,
          }),
        footnote:
          'これらの時刻は計算結果であり、どう感じるかを約束するものではありません。寝つくまで0分、または別の時間がかかる場合は、上の計算ツールを使ってください。',
        sleepCopy: SLEEP_JA,
      }}
    />
  );
}
