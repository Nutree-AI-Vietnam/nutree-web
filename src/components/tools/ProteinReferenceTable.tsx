import { gramsPerPound, proteinReferenceRows } from '@/lib/protein-reference';
import { calculateProtein, PROTEIN_PER_KG } from '@/lib/protein';
import { numberLocale } from '@/lib/intl-languages';

const tableWrapClass = 'mt-4 min-w-0 max-w-full overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white';

export type ProteinReferenceLanguage = 'en' | 'es' | 'id' | 'ms' | 'th' | 'ru';

export function showsProteinReferenceTable(language: string): language is ProteinReferenceLanguage {
  return (
    language === 'en' ||
    language === 'es' ||
    language === 'id' ||
    language === 'ms' ||
    language === 'th' ||
    language === 'ru'
  );
}

const LOCALIZED_COPY = {
  es: {
    heading: 'Proteína diaria según el peso corporal',
    caption: 'Proteína diaria según el peso corporal y el grupo',
    weight: 'Peso',
    general: 'Adulto general',
    older: '65 años o más',
    active: 'Entrenamiento',
  },
  th: {
    heading: 'โปรตีนต่อวันตามน้ำหนักตัว',
    caption: 'โปรตีนต่อวันตามน้ำหนักตัวและกลุ่ม',
    weight: 'น้ำหนัก',
    general: 'ผู้ใหญ่ทั่วไป',
    older: 'อายุ 65 ปีขึ้นไป',
    active: 'ออกกำลังกาย',
  },
  id: {
    heading: 'Protein harian menurut berat badan',
    caption: 'Protein harian menurut berat badan dan kelompok',
    weight: 'Berat',
    general: 'Umum',
    older: 'Usia 65+',
    active: 'Berlatih',
  },
  ms: {
    heading: 'Protein harian mengikut berat badan',
    caption: 'Protein harian mengikut berat badan dan kumpulan',
    weight: 'Berat',
    general: 'Umum',
    older: '65 tahun ke atas',
    active: 'Berlatih',
  },
  ru: {
    heading: 'Суточная норма белка по массе тела',
    caption: 'Суточная норма белка по массе тела и группе',
    weight: 'Вес',
    general: 'Взрослый',
    older: '65 лет и старше',
    active: 'Тренировки',
  },
} as const;

function gramsRange(weightKg: number, profile: 'general' | 'older' | 'active', unit = 'g'): string {
  const result = calculateProtein({ weightKg, profile });
  if (!result) throw new Error(`protein reference weight out of range: ${weightKg}`);
  return result.gramsLow === result.gramsHigh
    ? `${result.gramsLow} ${unit}`
    : `${result.gramsLow}–${result.gramsHigh} ${unit}`;
}

function localizedGrams(label: string, language: Exclude<ProteinReferenceLanguage, 'en'>): string {
  return language === 'ru' ? label.replace(/ g$/, ' г') : label;
}

function localizedIntro(language: Exclude<ProteinReferenceLanguage, 'en'>): string {
  const unit = language === 'ru' ? 'г' : 'g';
  const general = gramsRange(70, 'general', unit);
  const older = gramsRange(70, 'older', unit);
  const active = gramsRange(70, 'active', unit);
  const perKg = new Intl.NumberFormat(numberLocale(language), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  });
  const generalPerKg = perKg.format(PROTEIN_PER_KG.general.low);
  const olderLow = perKg.format(PROTEIN_PER_KG.older.low);
  const olderHigh = perKg.format(PROTEIN_PER_KG.older.high);
  const activeLow = perKg.format(PROTEIN_PER_KG.active.low);
  const activeHigh = perKg.format(PROTEIN_PER_KG.active.high);

  if (language === 'es') {
    return `La proteína diaria en gramos es el peso corporal en kilogramos multiplicado por el rango de g/kg de ese grupo. Con 70 kg, un adulto general obtiene ${general} (${generalPerKg} g/kg), a los 65 años o más ${older} (${olderLow}–${olderHigh} g/kg) y en entrenamiento ${active} (${activeLow}–${activeHigh} g/kg). Son estimaciones de la calculadora, no una prescripción médica personal.`;
  }
  if (language === 'th') {
    return `โปรตีนต่อวันเป็นกรัม คือน้ำหนักตัวเป็นกิโลกรัมคูณช่วง g/kg ของกลุ่มนั้น ที่น้ำหนัก 70 kg ผู้ใหญ่ทั่วไปได้ ${general} (${generalPerKg} g/kg) อายุ 65 ปีขึ้นไปได้ ${older} (${olderLow}–${olderHigh} g/kg) และผู้ออกกำลังกายได้ ${active} (${activeLow}–${activeHigh} g/kg) ตัวเลขนี้มาจากเครื่องคำนวณ ไม่ใช่คำแนะนำเฉพาะบุคคล`;
  }
  if (language === 'id') {
    return `Protein harian dalam gram adalah berat badan dalam kilogram dikali rentang g/kg untuk kelompok itu. Pada 70 kg, hasilnya ${general} untuk orang dewasa umum (${generalPerKg} g/kg), ${older} pada usia 65 tahun ke atas (${olderLow}–${olderHigh} g/kg) dan ${active} saat berlatih (${activeLow}–${activeHigh} g/kg). Angka ini berasal dari kalkulator, bukan anjuran pribadi.`;
  }
  if (language === 'ru') {
    return `Суточная норма белка в граммах равна массе тела в килограммах, умноженной на диапазон г/кг выбранной группы. При 70 кг взрослый без регулярных тренировок получает ${general} (${generalPerKg} г/кг), при возрасте 65 лет и старше — ${older} (${olderLow}–${olderHigh} г/кг), а при тренировках — ${active} (${activeLow}–${activeHigh} г/кг). Это оценки калькулятора, а не персональное назначение.`;
  }
  return `Protein harian dalam gram ialah berat badan dalam kilogram didarab julat g/kg bagi kumpulan itu. Pada 70 kg, hasilnya ${general} untuk orang dewasa umum (${generalPerKg} g/kg), ${older} pada umur 65 tahun ke atas (${olderLow}–${olderHigh} g/kg) dan ${active} semasa berlatih (${activeLow}–${activeHigh} g/kg). Angka ini datang daripada kalkulator, bukan preskripsi peribadi.`;
}

function localizedProteinReferenceTable({ language }: { language: Exclude<ProteinReferenceLanguage, 'en'> }) {
  const rows = proteinReferenceRows();
  const copy = LOCALIZED_COPY[language];
  const perKg = new Intl.NumberFormat(numberLocale(language), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  });
  const perKgUnit = language === 'ru' ? 'г/кг' : 'g/kg';
  const generalHeader = `${copy.general}, ${perKg.format(PROTEIN_PER_KG.general.low)} ${perKgUnit}`;
  const olderHeader = `${copy.older}, ${perKg.format(PROTEIN_PER_KG.older.low)}–${perKg.format(PROTEIN_PER_KG.older.high)}`;
  const activeHeader = `${copy.active}, ${perKg.format(PROTEIN_PER_KG.active.low)}–${perKg.format(PROTEIN_PER_KG.active.high)}`;

  return (
    <section className="mt-10 max-w-2xl">
      <h2 id="protein-by-weight" className="scroll-mt-6 font-display text-2xl font-bold text-foreground">
        {copy.heading}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{localizedIntro(language)}</p>
      <div className={tableWrapClass}>
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <caption className="sr-only">{copy.caption}</caption>
          <thead className="bg-primary-forest/[0.04]">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                {copy.weight}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                {generalHeader}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                {olderHeader}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                {activeHeader}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.weightKg} className="border-t border-primary-forest/10">
                <th
                  scope="row"
                  className={`px-4 py-3 text-left font-semibold text-foreground${language === 'es' || language === 'ru' ? ' whitespace-nowrap' : ''}`}
                >
                  {row.weightKg} kg
                </th>
                <td className="px-4 py-3 tabular-nums text-muted">{localizedGrams(row.general, language)}</td>
                <td className="px-4 py-3 tabular-nums text-muted">{localizedGrams(row.older, language)}</td>
                <td className="px-4 py-3 tabular-nums text-muted">{localizedGrams(row.active, language)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** Answer-first gram table for protein calculators that publish this reference. Figures come from `calculateProtein`. */
export function ProteinReferenceTable({ language = 'en' }: { language?: ProteinReferenceLanguage }) {
  if (language !== 'en') return localizedProteinReferenceTable({ language });

  const rows = proteinReferenceRows();
  const perLb = {
    general: gramsPerPound(PROTEIN_PER_KG.general.low).toFixed(2),
    olderLow: gramsPerPound(PROTEIN_PER_KG.older.low).toFixed(2),
    olderHigh: gramsPerPound(PROTEIN_PER_KG.older.high).toFixed(2),
    activeLow: gramsPerPound(PROTEIN_PER_KG.active.low).toFixed(2),
    activeHigh: gramsPerPound(PROTEIN_PER_KG.active.high).toFixed(2),
  };

  return (
    <section className="mt-10 max-w-2xl">
      <h2 id="protein-by-weight" className="scroll-mt-6 font-display text-2xl font-bold text-foreground">
        Daily protein by body weight
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Daily protein in grams is body weight in kilograms times the g/kg range for the group. For 70 kg that is 58 g
        for general adults (0.83 g/kg), 70–84 g at age 65 and over (1.0–1.2 g/kg) and 98–140 g when training (1.4–2.0
        g/kg). The same ranges are {perLb.general} g/lb, {perLb.olderLow}–{perLb.olderHigh} g/lb and{' '}
        {perLb.activeLow}–{perLb.activeHigh} g/lb. These are the calculator’s figures, not a personal prescription.
      </p>
      <div className={tableWrapClass}>
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <caption className="sr-only">Daily protein by body weight and group</caption>
          <thead className="bg-primary-forest/[0.04]">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                Weight
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                General, 0.83 g/kg
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                Age 65+, 1.0–1.2
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                Training, 1.4–2.0
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.weightKg} className="border-t border-primary-forest/10">
                <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                  {row.weightKg} kg
                </th>
                <td className="px-4 py-3 tabular-nums text-muted">{row.general}</td>
                <td className="px-4 py-3 tabular-nums text-muted">{row.older}</td>
                <td className="px-4 py-3 tabular-nums text-muted">{row.active}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
