import { Container } from "./Container";
import { comparison } from "@/content";

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <span className="text-accent">●</span>;
  if (value === false) return <span className="text-text-faint/60">○</span>;
  return <span className="font-mono text-[11px] text-text-muted">{value}</span>;
}

export function ComparisonTable() {
  return (
    <section className="border-b border-border py-24 sm:py-32">
      <Container>
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-accent">
            {comparison.eyebrow}
          </div>
          <h2 className="text-balance text-3xl font-medium tracking-tightest text-text sm:text-4xl">
            {comparison.title}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th className="border-b border-border px-4 py-4 font-mono text-[11px] uppercase tracking-widest text-text-faint" />
                {comparison.columns.map((col, i) => (
                  <th
                    key={col}
                    className={`border-b border-border px-4 py-4 font-mono text-[11px] uppercase tracking-widest ${
                      i === 0 ? "text-accent" : "text-text-faint"
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.label}>
                  <td className="border-b border-border px-4 py-4 text-text">
                    {row.label}
                  </td>
                  {row.values.map((v, i) => (
                    <td
                      key={i}
                      className="border-b border-border px-4 py-4 text-center"
                    >
                      <Cell value={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 font-mono text-[11px] text-text-faint">
          ● supported · ○ not supported · text = nuance
        </p>
      </Container>
    </section>
  );
}
