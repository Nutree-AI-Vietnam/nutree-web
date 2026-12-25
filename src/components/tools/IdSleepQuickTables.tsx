import { SLEEP_ID } from '@/lib/calculators/sleep/id';
import { recommendedHoursFromAasm, SleepQuickTables } from '@/components/tools/sleepQuickTablesShared';

const BED_LABELS = {
  '21:00': '21:00 (9 malam)',
  '22:00': '22:00 (10 malam)',
  '22:30': '22:30 (10.30 malam)',
  '23:00': '23:00 (11 malam)',
  '23:30': '23:30 (11.30 malam)',
  '00:00': '00:00 (12 malam)',
  '00:30': '00:30 (12.30 malam)',
  '01:00': '01:00 (1 pagi)',
} as const;

const WAKE_LABELS = {
  '05:00': '05:00 (5 pagi)',
  '05:30': '05:30 (5.30 pagi)',
  '06:00': '06:00 (6 pagi)',
  '06:30': '06:30 (6.30 pagi)',
  '07:00': '07:00 (7 pagi)',
  '08:00': '08:00 (8 pagi)',
} as const;

/** Static Indonesian bedtime and wake-up tables for `/id/sleep-calculator`. */
export function IdSleepQuickTables() {
  return (
    <SleepQuickTables
      copy={{
        headingId: 'tabel-cepat-jam-tidur',
        heading: 'Tabel cepat jam tidur dan jam bangun',
        intro:
          'Jika Anda berbaring sekarang, tambahkan 15 menit untuk tertidur, lalu 7 jam, 5 siklus (7 jam 30 menit), 8 jam, atau 6 siklus (9 jam). Satu siklus dihitung 90 menit. Angka 15 menit itu nilai awal, bukan rata-rata. AASM merekomendasikan orang dewasa tidur 7 jam atau lebih setiap malam.',
        columns: ['7 jam', '5 siklus (7 jam 30)', '8 jam', '6 siklus (9 jam)'],
        bedCaption: 'Jika Anda tidur pukul… (dengan 15 menit untuk tertidur)',
        bedRowHeader: 'Jam tidur',
        wakeCaption: 'Jika Anda bangun pukul… (dengan 15 menit untuk tertidur)',
        wakeRowHeader: 'Jam bangun',
        bedLabels: BED_LABELS,
        wakeLabels: WAKE_LABELS,
        ageCaption: 'Durasi tidur yang direkomendasikan menurut kelompok usia (AASM)',
        ageGroupHeader: 'Kelompok usia',
        ageHoursHeader: 'Durasi yang direkomendasikan',
        formatAgeHours: (group) =>
          recommendedHoursFromAasm(group, {
            orMore: (hours) => `${hours} jam atau lebih`,
            range: (min, max) => `${min} sampai ${max} jam`,
          }),
        footnote:
          'Jam-jam ini hanya hasil hitungan: tidak menjanjikan bagaimana perasaan Anda. Jika Anda butuh 0 menit atau waktu lain untuk tertidur, gunakan kalkulator di atas.',
        sleepCopy: SLEEP_ID,
      }}
    />
  );
}
