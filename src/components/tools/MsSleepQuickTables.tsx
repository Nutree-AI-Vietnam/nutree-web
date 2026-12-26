import { SLEEP_MS } from '@/lib/calculators/sleep/ms';
import { recommendedHoursFromAasm, SleepQuickTables } from '@/components/tools/sleepQuickTablesShared';

const BED_LABELS = {
  '21:00': '21:00 (9 malam)',
  '22:00': '22:00 (10 malam)',
  '22:30': '22:30 (10:30 malam)',
  '23:00': '23:00 (11 malam)',
  '23:30': '23:30 (11:30 malam)',
  '00:00': '00:00 (12 malam)',
  '00:30': '00:30 (12:30 malam)',
  '01:00': '01:00 (1 pagi)',
} as const;

const WAKE_LABELS = {
  '05:00': '05:00 (5 pagi)',
  '05:30': '05:30 (5:30 pagi)',
  '06:00': '06:00 (6 pagi)',
  '06:30': '06:30 (6:30 pagi)',
  '07:00': '07:00 (7 pagi)',
  '08:00': '08:00 (8 pagi)',
} as const;

/** Static Malay bedtime and wake-up tables for `/ms/sleep-calculator`. */
export function MsSleepQuickTables() {
  return (
    <SleepQuickTables
      copy={{
        headingId: 'jadual-pantas-waktu-tidur',
        heading: 'Jadual pantas waktu tidur dan waktu bangun',
        intro:
          'Jika anda baring sekarang, tambah 15 minit untuk terlelap, kemudian 7 jam, 5 kitaran (7 jam 30 minit), 8 jam, atau 6 kitaran (9 jam). Satu kitaran dikira 90 minit. 15 minit itu nilai permulaan, bukan purata. AASM mengesyorkan orang dewasa tidur 7 jam atau lebih setiap malam.',
        columns: ['7 jam', '5 kitaran (7 jam 30)', '8 jam', '6 kitaran (9 jam)'],
        bedCaption: 'Jika anda tidur pada… (dengan 15 minit untuk terlelap)',
        bedRowHeader: 'Waktu tidur',
        wakeCaption: 'Jika anda bangun pada… (dengan 15 minit untuk terlelap)',
        wakeRowHeader: 'Waktu bangun',
        bedLabels: BED_LABELS,
        wakeLabels: WAKE_LABELS,
        ageCaption: 'Tempoh tidur yang disyorkan mengikut kumpulan umur (AASM)',
        ageGroupHeader: 'Kumpulan umur',
        ageHoursHeader: 'Tempoh yang disyorkan',
        formatAgeHours: (group) =>
          recommendedHoursFromAasm(group, {
            orMore: (hours) => `${hours} jam atau lebih`,
            range: (min, max) => `${min} hingga ${max} jam`,
          }),
        footnote:
          'Waktu ini hanyalah kiraan: ia tidak menjanjikan bagaimana perasaan anda. Jika anda mengambil 0 minit atau masa lain untuk terlelap, gunakan kalkulator di atas.',
        sleepCopy: SLEEP_MS,
      }}
    />
  );
}
