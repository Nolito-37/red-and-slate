import { copy } from "@/content/copy";
import type { Lang } from "@/content/site";

// One bar colour per status, in the order of the statuses in the copy.
const statusColors = ["bg-foreground", "bg-primary", "bg-primary-strong", "bg-muted-foreground"];

/** Preview of a monthly report. The figures are the owner's demonstration data. */
export function TvaliaDashboard({ lang }: { lang: Lang }) {
  const d = copy[lang].tvalia.dash;
  const total = d.statuses.reduce((sum, status) => sum + status.count, 0);

  return (
    <figure className="surface-light overflow-hidden rounded-lg border bg-card shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-background px-4 py-3">
        <p className="font-mono text-xs font-medium tracking-wide text-muted-foreground">{d.window}</p>
        <p className="rounded-sm border border-brand px-2 py-1 font-mono text-[0.6875rem] font-medium tracking-wide text-brand uppercase">
          {d.badge}
        </p>
      </div>

      <div className="grid gap-6 p-5 sm:p-7">
        <div>
          <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">{d.period}</p>
          <p className="mt-3 text-sm font-medium text-muted-foreground">{d.mainLabel}</p>
          <p className="mt-1 font-mono text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            {d.mainValue}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{d.mainSub}</p>
        </div>

        <div aria-hidden="true" className="flex h-2.5 w-full overflow-hidden rounded-full bg-background">
          {d.statuses.map((status, index) => (
            <div
              key={status.label}
              className={statusColors[index] ?? "bg-muted-foreground"}
              style={{ width: `${(status.count / total) * 100}%` }}
            />
          ))}
        </div>

        <table className="w-full text-sm">
          <caption className="sr-only">{d.statusTitle}</caption>
          <thead>
            <tr className="border-b text-left font-mono text-xs tracking-wide text-muted-foreground uppercase">
              <th scope="col" className="py-2 font-medium">
                {d.statusCol}
              </th>
              <th scope="col" className="py-2 text-right font-medium">
                {d.countCol}
              </th>
            </tr>
          </thead>
          <tbody>
            {d.statuses.map((status, index) => (
              <tr key={status.label} className="border-b last:border-b-0">
                <th scope="row" className="py-3 text-left font-normal text-foreground">
                  <span className="inline-flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`size-2.5 shrink-0 rounded-full ${statusColors[index] ?? "bg-muted-foreground"}`}
                    />
                    {status.label}
                  </span>
                </th>
                <td className="py-3 text-right font-mono font-medium text-foreground">{status.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
