import Link from 'next/link';
import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { CaloriesBurnedCalculator } from '@/components/tools/CaloriesBurnedCalculator';
import {
  CaloriesBurnedReferenceTable,
  showsCaloriesBurnedReferenceTable,
  type CaloriesBurnedReferenceLanguage,
} from '@/components/tools/CaloriesBurnedReferenceTable';
import { CALORIES_BURNED_COPY, caloriesBurnedSources } from '@/lib/calories-burned-content';
import type { HomeLanguage } from '@/lib/intl-languages';

const clusterLinkClass =
  'font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2';

/** Contextual links from a session burn to a daily calorie target. */
function CaloriesBurnedClusterLinks({ language }: { language: CaloriesBurnedReferenceLanguage }) {
  if (language === 'en') {
    return (
      <p className="mt-10 text-base leading-relaxed text-muted">
        To turn a session figure into a daily calorie target, start with the{' '}
        <Link href="/en/tdee-calculator" className={clusterLinkClass}>
          TDEE calculator
        </Link>{' '}
        for maintenance calories, then the{' '}
        <Link href="/en/calorie-deficit-calculator" className={clusterLinkClass}>
          calorie deficit calculator
        </Link>{' '}
        for a target at a chosen pace. If you are choosing a logging app, see the{' '}
        <Link href="/en/compare/myfitnesspal-alternative" className={clusterLinkClass}>
          side-by-side calorie app comparison
        </Link>
        .
      </p>
    );
  }

  if (language === 'es') {
    return (
      <p className="mt-10 text-base leading-relaxed text-muted">
        Para pasar las calorías de una sesión a un objetivo diario, usa la{' '}
        <Link href="/es/tdee-calculator" className={clusterLinkClass}>
          calculadora de TDEE
        </Link>{' '}
        para las calorías de mantenimiento y la{' '}
        <Link href="/es/calorie-deficit-calculator" className={clusterLinkClass}>
          calculadora de déficit calórico
        </Link>{' '}
        para un objetivo según el ritmo.
      </p>
    );
  }

  if (language === 'th') {
    return (
      <p className="mt-10 text-base leading-relaxed text-muted">
        หากต้องการเปลี่ยนตัวเลขของแต่ละครั้งเป็นเป้าแคลอรี่ต่อวัน ให้เริ่มจาก{' '}
        <Link href="/th/tdee-calculator" className={clusterLinkClass}>
          เครื่องคำนวณ TDEE
        </Link>{' '}
        เพื่อดูแคลอรี่คงที่ แล้วใช้{' '}
        <Link href="/th/calorie-deficit-calculator" className={clusterLinkClass}>
          เครื่องคำนวณแคลอรี่ขาดดุล
        </Link>{' '}
        เพื่อตั้งเป้าตามความเร็วที่เลือก
      </p>
    );
  }

  if (language === 'id') {
    return (
      <p className="mt-10 text-base leading-relaxed text-muted">
        Untuk mengubah angka satu sesi menjadi target kalori harian, mulai dari{' '}
        <Link href="/id/tdee-calculator" className={clusterLinkClass}>
          Kalkulator TDEE
        </Link>{' '}
        untuk kalori pemeliharaan, lalu{' '}
        <Link href="/id/calorie-deficit-calculator" className={clusterLinkClass}>
          Kalkulator defisit kalori
        </Link>{' '}
        untuk target pada laju yang dipilih.
      </p>
    );
  }

  return (
    <p className="mt-10 text-base leading-relaxed text-muted">
      Untuk menukar angka satu sesi kepada sasaran kalori harian, mulakan dengan{' '}
      <Link href="/ms/tdee-calculator" className={clusterLinkClass}>
        Kalkulator TDEE
      </Link>{' '}
      bagi kalori penyelenggaraan, kemudian{' '}
      <Link href="/ms/calorie-deficit-calculator" className={clusterLinkClass}>
        Kalkulator defisit kalori
      </Link>{' '}
      bagi sasaran pada kadar yang dipilih.
    </p>
  );
}

/** The calories burned calculator page in one language. */
export function CaloriesBurnedCalculatorPage({ language }: { language: HomeLanguage }) {
  const showReference = showsCaloriesBurnedReferenceTable(language);
  return (
    <CalculatorPageShell
      tool="calories-burned"
      language={language}
      copy={CALORIES_BURNED_COPY[language]}
      sources={caloriesBurnedSources()}
      afterTool={showReference ? <CaloriesBurnedReferenceTable language={language} /> : null}
      extra={showReference ? <CaloriesBurnedClusterLinks language={language} /> : null}
    >
      <CaloriesBurnedCalculator language={language} />
    </CalculatorPageShell>
  );
}
