import { SLEEP_KO } from '@/lib/calculators/sleep/ko';
import { recommendedHoursFromAasm, SleepQuickTables } from '@/components/tools/sleepQuickTablesShared';

const BED_LABELS = {
  '21:00': '21:00 (오후 9시)',
  '22:00': '22:00 (오후 10시)',
  '22:30': '22:30 (오후 10시 30분)',
  '23:00': '23:00 (오후 11시)',
  '23:30': '23:30 (오후 11시 30분)',
  '00:00': '00:00 (자정)',
  '00:30': '00:30 (오전 12시 30분)',
  '01:00': '01:00 (오전 1시)',
} as const;

const WAKE_LABELS = {
  '05:00': '05:00 (오전 5시)',
  '05:30': '05:30 (오전 5시 30분)',
  '06:00': '06:00 (오전 6시)',
  '06:30': '06:30 (오전 6시 30분)',
  '07:00': '07:00 (오전 7시)',
  '08:00': '08:00 (오전 8시)',
} as const;

/** Static Korean bedtime and wake-up tables for `/ko/sleep-calculator`. */
export function KoSleepQuickTables() {
  return (
    <SleepQuickTables
      copy={{
        headingId: 'sleep-quick-reference',
        heading: '취침·기상 시각 빠른 참고표',
        intro:
          '지금 잠자리에 든다면 잠드는 데 걸리는 15분을 더한 뒤 7시간, 5주기(7시간 30분), 8시간 또는 6주기(9시간)를 더하면 됩니다. 한 주기는 90분으로 계산해요. 이 15분은 시작값이며 평균이 아니에요. AASM은 성인에게 하룻밤 7시간 이상 수면을 권장해요.',
        columns: ['7시간', '5주기 (7시간 30분)', '8시간', '6주기 (9시간)'],
        bedCaption: '취침 시각이 …일 때 (잠드는 데 15분 포함)',
        bedRowHeader: '취침 시각',
        wakeCaption: '기상 시각이 …일 때 (잠드는 데 15분 포함)',
        wakeRowHeader: '기상 시각',
        bedLabels: BED_LABELS,
        wakeLabels: WAKE_LABELS,
        ageCaption: '연령대별 권장 수면 시간 (AASM)',
        ageGroupHeader: '연령대',
        ageHoursHeader: '권장 시간',
        formatAgeHours: (group) =>
          recommendedHoursFromAasm(group, {
            orMore: (hours) => `${hours}시간 이상`,
            range: (min, max) => `${min}~${max}시간`,
          }),
        footnote:
          '이 시각은 계산일 뿐이며, 컨디션이 어떨지는 약속하지 않아요. 잠드는 데 0분이나 다른 시간이 걸린다면 위 계산기를 사용하세요.',
        sleepCopy: SLEEP_KO,
      }}
    />
  );
}
