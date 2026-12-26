import { RU_MACRO_GOALS, RU_MACRO_GUIDE, ruMacroGoalLabel, ruMacroSplitRows } from '@/lib/macro-ru-guide';

const sectionHeadingClass = 'scroll-mt-6 font-display text-2xl font-bold text-foreground';
const tableWrapClass = 'mt-4 min-w-0 max-w-full overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white';

/** Server-rendered Russian БЖУ tables for `/ru/macro-calculator`. Figures come from `calculateMacros`. */
export function RuMacroGuide() {
  return (
    <section className="mt-10 max-w-2xl">
      <h2 id={RU_MACRO_GUIDE.headingId} className={sectionHeadingClass}>
        {RU_MACRO_GUIDE.title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{RU_MACRO_GUIDE.intro}</p>
      {RU_MACRO_GOALS.map((goal) => {
        const rows = ruMacroSplitRows(goal);
        const caption = `${RU_MACRO_GUIDE.title}: ${ruMacroGoalLabel(goal)}, 70 кг`;
        return (
          <div key={goal} className={tableWrapClass}>
            <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
              <caption className="px-4 py-3 text-left text-base font-semibold text-foreground">{caption}</caption>
              <thead className="bg-primary-forest/[0.04]">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                    {RU_MACRO_GUIDE.headers.calories}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                    {RU_MACRO_GUIDE.headers.protein}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                    {RU_MACRO_GUIDE.headers.fat}
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                    {RU_MACRO_GUIDE.headers.carbs}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={`${goal}-${row.calories}`} className="border-t border-primary-forest/10">
                    <th scope="row" className="px-4 py-3 text-left font-semibold text-foreground">
                      {row.calories} ккал
                    </th>
                    <td className="px-4 py-3 tabular-nums text-muted">{row.proteinG}</td>
                    <td className="px-4 py-3 tabular-nums text-muted">{row.fatG}</td>
                    <td className="px-4 py-3 tabular-nums text-muted">{row.carbsG}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
      <p className="mt-4 text-base leading-relaxed text-muted">{RU_MACRO_GUIDE.note}</p>
    </section>
  );
}
