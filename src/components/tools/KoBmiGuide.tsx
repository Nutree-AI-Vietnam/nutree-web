import {
  KO_BMI_GUIDE,
  koBmiAsianPointRows,
  koBmiCategoryRows,
  koBmiHeightRows,
} from '@/lib/bmi-ko-guide';

const sectionHeadingClass = 'scroll-mt-6 font-display text-2xl font-bold text-foreground';
const tableWrapClass = 'mt-4 min-w-0 max-w-full overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white';

function formatKg(value: number): string {
  return value.toFixed(1);
}

/** Server-rendered Korean BMI tables for `/ko/bmi-calculator`. Figures come from the BMI helpers. */
export function KoBmiGuide() {
  const categoryRows = koBmiCategoryRows();
  const asianRows = koBmiAsianPointRows();
  const heightRows = koBmiHeightRows();

  return (
    <div className="mt-10 max-w-2xl">
      <section>
        <h2 id={KO_BMI_GUIDE.categoriesHeadingId} className={sectionHeadingClass}>
          {KO_BMI_GUIDE.categoriesTitle}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted">{KO_BMI_GUIDE.categoriesIntro}</p>
        <div className={tableWrapClass}>
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <caption className="sr-only">{KO_BMI_GUIDE.categoriesTitle}</caption>
            <thead className="bg-primary-forest/[0.04]">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                  {KO_BMI_GUIDE.categoryHeaders.group}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                  {KO_BMI_GUIDE.categoryHeaders.range}
                </th>
              </tr>
            </thead>
            <tbody>
              {categoryRows.map((row) => (
                <tr key={row.category} className="border-t border-primary-forest/10">
                  <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                    {row.label}
                  </th>
                  <td className="px-4 py-3 tabular-nums text-muted">{row.bmiRange}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={tableWrapClass}>
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <caption className="sr-only">{KO_BMI_GUIDE.asianHeaders.point}</caption>
            <thead className="bg-primary-forest/[0.04]">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                  {KO_BMI_GUIDE.asianHeaders.point}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                  {KO_BMI_GUIDE.asianHeaders.meaning}
                </th>
              </tr>
            </thead>
            <tbody>
              {asianRows.map((row) => (
                <tr key={row.point} className="border-t border-primary-forest/10">
                  <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                    {row.label}
                  </th>
                  <td className="px-4 py-3 text-muted">{KO_BMI_GUIDE.asianMeaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-base leading-relaxed text-muted">{KO_BMI_GUIDE.categoryNote}</p>
      </section>

      <section className="mt-10">
        <h2 id={KO_BMI_GUIDE.heightHeadingId} className={sectionHeadingClass}>
          {KO_BMI_GUIDE.heightTitle}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted">{KO_BMI_GUIDE.heightIntro}</p>
        <div className={tableWrapClass}>
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <caption className="sr-only">{KO_BMI_GUIDE.heightTitle}</caption>
            <thead className="bg-primary-forest/[0.04]">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                  {KO_BMI_GUIDE.heightHeaders.height}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                  {KO_BMI_GUIDE.heightHeaders.range}
                </th>
              </tr>
            </thead>
            <tbody>
              {heightRows.map((row) => (
                <tr key={row.heightCm} className="border-t border-primary-forest/10">
                  <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                    {row.heightCm} cm
                  </th>
                  <td className="px-4 py-3 tabular-nums text-muted">
                    {formatKg(row.healthyLowKg)}~{formatKg(row.healthyHighKg)} kg
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-base leading-relaxed text-muted">{KO_BMI_GUIDE.heightNote}</p>
      </section>
    </div>
  );
}
