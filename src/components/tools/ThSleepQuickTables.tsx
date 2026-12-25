import { SLEEP_TH } from '@/lib/calculators/sleep/th';
import { recommendedHoursFromAasm, SleepQuickTables } from '@/components/tools/sleepQuickTablesShared';

const BED_LABELS = {
  '21:00': '21:00 (3 ทุ่ม)',
  '22:00': '22:00 (4 ทุ่ม)',
  '22:30': '22:30 (4 ทุ่มครึ่ง)',
  '23:00': '23:00 (5 ทุ่ม)',
  '23:30': '23:30 (5 ทุ่มครึ่ง)',
  '00:00': '00:00 (เที่ยงคืน)',
  '00:30': '00:30 (เที่ยงคืนครึ่ง)',
  '01:00': '01:00 (ตี 1)',
} as const;

const WAKE_LABELS = {
  '05:00': '05:00 (ตี 5)',
  '05:30': '05:30 (ตี 5 ครึ่ง)',
  '06:00': '06:00 (6 โมงเช้า)',
  '06:30': '06:30 (6 โมงครึ่ง)',
  '07:00': '07:00 (7 โมงเช้า)',
  '08:00': '08:00 (8 โมงเช้า)',
} as const;

/** Static Thai bedtime and wake-up tables for `/th/sleep-calculator`. */
export function ThSleepQuickTables() {
  return (
    <SleepQuickTables
      copy={{
        headingId: 'sleep-quick-reference',
        heading: 'ตารางอ้างอิงด่วนเวลานอนและเวลาตื่น',
        intro:
          'ถ้าเข้านอนตอนนี้ ให้บวก 15 นาทีสำหรับเวลาที่ใช้หลับ แล้วบวก 7 ชั่วโมง 5 รอบ (7 ชั่วโมง 30 นาที) 8 ชั่วโมง หรือ 6 รอบ (9 ชั่วโมง) หนึ่งรอบนับเป็น 90 นาที 15 นาทีนี้เป็นค่าเริ่มต้น ไม่ใช่ค่าเฉลี่ย AASM แนะนำให้ผู้ใหญ่นอน 7 ชั่วโมงขึ้นไปต่อคืน',
        columns: ['7 ชม.', '5 รอบ (7 ชม. 30)', '8 ชม.', '6 รอบ (9 ชม.)'],
        bedCaption: 'ถ้าเข้านอนเวลา… (บวก 15 นาทีที่ใช้หลับ)',
        bedRowHeader: 'เวลาเข้านอน',
        wakeCaption: 'ถ้าตื่นเวลา… (บวก 15 นาทีที่ใช้หลับ)',
        wakeRowHeader: 'เวลาตื่น',
        bedLabels: BED_LABELS,
        wakeLabels: WAKE_LABELS,
        ageCaption: 'ระยะเวลานอนที่แนะนำตามช่วงอายุ (AASM)',
        ageGroupHeader: 'ช่วงอายุ',
        ageHoursHeader: 'ระยะเวลาที่แนะนำ',
        formatAgeHours: (group) =>
          recommendedHoursFromAasm(group, {
            orMore: (hours) => `${hours} ชั่วโมงขึ้นไป`,
            range: (min, max) => `${min} ถึง ${max} ชั่วโมง`,
          }),
        footnote:
          'เวลาเหล่านี้เป็นเพียงการคำนวณ ไม่ได้รับประกันว่าคุณจะรู้สึกอย่างไร หากคุณใช้ 0 นาทีหรือเวลาอื่นในการหลับ ให้ใช้เครื่องคำนวณด้านบน',
        sleepCopy: SLEEP_TH,
      }}
    />
  );
}
