import { SLEEP_RU } from '@/lib/calculators/sleep/ru';
import { recommendedHoursFromAasm, SleepQuickTables } from '@/components/tools/sleepQuickTablesShared';

const BED_LABELS = {
  '21:00': '21:00 (9 вечера)',
  '22:00': '22:00 (10 вечера)',
  '22:30': '22:30 (10:30 вечера)',
  '23:00': '23:00 (11 вечера)',
  '23:30': '23:30 (11:30 вечера)',
  '00:00': '00:00 (полночь)',
  '00:30': '00:30 (0:30 ночи)',
  '01:00': '01:00 (1 ночи)',
} as const;

const WAKE_LABELS = {
  '05:00': '05:00 (5 утра)',
  '05:30': '05:30 (5:30 утра)',
  '06:00': '06:00 (6 утра)',
  '06:30': '06:30 (6:30 утра)',
  '07:00': '07:00 (7 утра)',
  '08:00': '08:00 (8 утра)',
} as const;

/** Static Russian bedtime and wake-up tables for `/ru/sleep-calculator`. */
export function RuSleepQuickTables() {
  return (
    <SleepQuickTables
      copy={{
        headingId: 'sleep-quick-reference',
        heading: 'Краткая таблица времени сна и подъёма',
        intro:
          'Если вы ложитесь сейчас, добавьте 15 минут на засыпание, затем 7 часов, 5 циклов (7 часов 30 минут), 8 часов или 6 циклов (9 часов). Один цикл считается как 90 минут. Эти 15 минут — начальное значение, а не среднее. AASM рекомендует взрослым спать 7 часов и больше каждую ночь.',
        columns: ['7 ч', '5 циклов (7 ч 30)', '8 ч', '6 циклов (9 ч)'],
        bedCaption: 'Если вы ложитесь в… (с 15 минутами на засыпание)',
        bedRowHeader: 'Время отхода ко сну',
        wakeCaption: 'Если вы встаёте в… (с 15 минутами на засыпание)',
        wakeRowHeader: 'Время подъёма',
        bedLabels: BED_LABELS,
        wakeLabels: WAKE_LABELS,
        ageCaption: 'Рекомендуемая продолжительность сна по возрасту (AASM)',
        ageGroupHeader: 'Возрастная группа',
        ageHoursHeader: 'Рекомендуемая продолжительность',
        formatAgeHours: (group) =>
          recommendedHoursFromAasm(group, {
            orMore: (hours) => `${hours} часов и больше`,
            range: (min, max) => `${min}–${max} часов`,
          }),
        footnote:
          'Эти значения — только расчёт: они не обещают, как вы будете себя чувствовать. Если на засыпание уходит 0 минут или другое время, воспользуйтесь калькулятором выше.',
        sleepCopy: SLEEP_RU,
      }}
    />
  );
}
