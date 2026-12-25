import { gramsPerPound, proteinReferenceRows } from '@/lib/protein-reference';
import { PROTEIN_PER_KG } from '@/lib/protein';

const tableWrapClass = 'mt-4 min-w-0 max-w-full overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white';

/** Answer-first gram table for the English protein calculator. Figures come from `calculateProtein`. */
export function ProteinReferenceTable() {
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
