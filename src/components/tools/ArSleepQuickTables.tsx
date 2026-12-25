import { SLEEP_AR } from '@/lib/calculators/sleep/ar';
import { recommendedHoursFromAasm, SleepQuickTables } from '@/components/tools/sleepQuickTablesShared';

const BED_LABELS = {
  '21:00': '21:00 (9 مساءً)',
  '22:00': '22:00 (10 مساءً)',
  '22:30': '22:30 (10:30 مساءً)',
  '23:00': '23:00 (11 مساءً)',
  '23:30': '23:30 (11:30 مساءً)',
  '00:00': '00:00 (منتصف الليل)',
  '00:30': '00:30 (12:30 بعد منتصف الليل)',
  '01:00': '01:00 (1 صباحاً)',
} as const;

const WAKE_LABELS = {
  '05:00': '05:00 (5 صباحاً)',
  '05:30': '05:30 (5:30 صباحاً)',
  '06:00': '06:00 (6 صباحاً)',
  '06:30': '06:30 (6:30 صباحاً)',
  '07:00': '07:00 (7 صباحاً)',
  '08:00': '08:00 (8 صباحاً)',
} as const;

/** Static Arabic bedtime and wake-up tables for `/ar/sleep-calculator`. */
export function ArSleepQuickTables() {
  return (
    <SleepQuickTables
      copy={{
        headingId: 'sleep-quick-reference',
        heading: 'جداول سريعة لوقت النوم ووقت الاستيقاظ',
        intro:
          'إذا استلقيت الآن، أضف 15 دقيقة حتى تخلد إلى النوم، ثم 7 ساعات أو 5 دورات (7 ساعات و30 دقيقة) أو 8 ساعات أو 6 دورات (9 ساعات). تُحسب الدورة 90 دقيقة. تلك الدقائق الخمس عشرة قيمة بداية وليست متوسطاً. توصي AASM البالغين بالنوم 7 ساعات أو أكثر كل ليلة.',
        columns: ['7 ساعات', '5 دورات (7 ساعات و30)', '8 ساعات', '6 دورات (9 ساعات)'],
        bedCaption: 'إذا نمت عند… (مع 15 دقيقة حتى الخلود إلى النوم)',
        bedRowHeader: 'وقت النوم',
        wakeCaption: 'إذا استيقظت عند… (مع 15 دقيقة حتى الخلود إلى النوم)',
        wakeRowHeader: 'وقت الاستيقاظ',
        bedLabels: BED_LABELS,
        wakeLabels: WAKE_LABELS,
        ageCaption: 'مدة النوم الموصى بها حسب الفئة العمرية (AASM)',
        ageGroupHeader: 'الفئة العمرية',
        ageHoursHeader: 'المدة الموصى بها',
        formatAgeHours: (group) =>
          recommendedHoursFromAasm(group, {
            orMore: (hours) => `${hours} ساعات أو أكثر`,
            range: (min, max) => `من ${min} إلى ${max} ساعات`,
          }),
        footnote:
          'هذه الأوقات حساب فقط: ولا تعد بما ستشعر به. إذا كنت تستغرق 0 دقيقة أو وقتاً آخر لتخلد إلى النوم، فاستخدم الحاسبة أعلاه.',
        sleepCopy: SLEEP_AR,
        dir: 'rtl',
      }}
    />
  );
}
