import { STAGES } from "@/lib/stages";
import { cn } from "@/lib/utils";
import type { ApplicationStatus } from "@/types/application";

// Static picture of the dashboard for the landing page. Same pieces as the real
// pipeline + list, just with made up companies so it never shows anyone's data.
const counts: [ApplicationStatus, number][] = [
  ["applied", 9],
  ["hr-call", 4],
  ["technical", 2],
  ["offer", 1],
  ["rejected", 3],
];

const rows: { company: string; role: string; stage: ApplicationStatus; note: string; late?: boolean }[] = [
  { company: "Nordlys Systems", role: "Junior frontend developer", stage: "technical", note: "Interview Thu" },
  { company: "Baltic Pay", role: "Full stack intern", stage: "applied", note: "9 days quiet", late: true },
  { company: "Saulė Energy", role: "React developer", stage: "hr-call", note: "Called 2 Dec" },
  { company: "Vilkas Logistics", role: "Web developer", stage: "offer", note: "Reply by 12 Dec" },
];

export function ProductPreview({ className }: { className?: string }) {
  const total = counts.reduce((sum, [, n]) => sum + n, 0);

  return (
    <figure
      className={cn("rounded-2xl border border-white/70 bg-white/80 p-4 shadow-xl backdrop-blur-md md:p-6", className)}
      aria-label="Preview of the Career Tracker dashboard"
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="title-3">Your applications</p>
        <p className="caption-2 tabular text-muted-foreground">{total} tracked</p>
      </div>

      <div className="mt-4 flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden>
        {counts.map(([stage, n]) => (
          <span key={stage} className={STAGES[stage].bar} style={{ flexGrow: n }} />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
        {counts.map(([stage, n]) => (
          <li key={stage} className="caption-5 flex items-center gap-1 text-muted-foreground">
            <span className={cn("h-2 w-2 rounded-full", STAGES[stage].bar)} />
            {STAGES[stage].label} <span className="tabular text-foreground">{n}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-4 divide-y rounded-xl border bg-card">
        {rows.map((r) => (
          <li key={r.company} className="flex items-center justify-between gap-3 px-3 py-3">
            <div className="min-w-0">
              <p className="body-5 truncate">{r.company}</p>
              <p className="caption-5 truncate text-muted-foreground">{r.role}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <span className={cn("caption-4 rounded-md px-2 py-0.5", STAGES[r.stage].chip)}>
                {STAGES[r.stage].label}
              </span>
              <span className={cn("caption-5", r.late ? "text-amber-800" : "text-muted-foreground")}>{r.note}</span>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
