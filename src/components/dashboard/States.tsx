import { Plus } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { STAGES } from "@/lib/stages";
import { cn } from "@/lib/utils";

export function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <section className="grid gap-8 rounded-2xl border bg-card p-6 md:grid-cols-[1fr_auto] md:items-center md:p-12">
      <div className="flex max-w-[480px] flex-col gap-4">
        <h2 className="heading-5">Add your first application</h2>
        <p className="body-3 text-muted-foreground">
          Start with the last job you applied to. You only need the company, the role and the date, everything else
          can wait.
        </p>
        <Button onClick={onAdd} className="self-start">
          <Plus weight="bold" aria-hidden />
          Add application
        </Button>
      </div>

      {/* a hint of what the list will look like once it has something in it */}
      <div className="hidden w-64 flex-col gap-2 md:flex" aria-hidden>
        {(["technical", "hr-call", "applied"] as const).map((s, i) => (
          <div key={s} className="flex items-center justify-between rounded-xl border border-dashed px-3 py-3" style={{ opacity: 1 - i * 0.25 }}>
            <span className="h-2 w-24 rounded-full bg-muted" />
            <span className={cn("caption-4 rounded-md px-2 py-0.5", STAGES[s].chip)}>{STAGES[s].label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function NoMatches({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed p-6">
      <p className="body-3">Nothing in this stage right now.</p>
      <Button variant="secondary" size="sm" onClick={onReset}>
        Show all applications
      </Button>
    </div>
  );
}

// Shaped like the real thing so the page doesn't jump when data arrives.
export function ListSkeleton() {
  return (
    <div className="flex flex-col gap-4" role="status" aria-label="Loading applications">
      <div className="h-[104px] animate-pulse rounded-2xl bg-muted" />
      <div className="flex flex-col divide-y rounded-2xl border bg-card">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between gap-4 p-4">
            <div className="flex flex-col gap-2">
              <span className="h-3 w-40 animate-pulse rounded bg-muted" />
              <span className="h-3 w-24 animate-pulse rounded bg-muted" />
            </div>
            <span className="h-6 w-20 animate-pulse rounded-md bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
