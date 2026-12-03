import { STAGES, STAGE_ORDER } from "@/lib/stages";
import { cn } from "@/lib/utils";
import type { ApplicationStatus } from "@/types/application";

export type Filter = ApplicationStatus | "all";

type Props = {
  counts: Record<ApplicationStatus, number>;
  total: number;
  active: Filter;
  onChange: (f: Filter) => void;
};

/**
 * The bar is proportional to how many applications sit in each stage.
 * The buttons under it double as filters for the list.
 */
export function Pipeline({ counts, total, active, onChange }: Props) {
  return (
    <section aria-labelledby="pipeline-title" className="flex flex-col gap-4 rounded-2xl border bg-card p-4 md:p-6">
      <h2 id="pipeline-title" className="sr-only">
        Applications by stage
      </h2>

      <div className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-muted" aria-hidden>
        {STAGE_ORDER.map((stage) =>
          counts[stage] > 0 ? (
            <span
              key={stage}
              className={cn(
                STAGES[stage].bar,
                "transition-opacity duration-300 ease-out",
                active !== "all" && active !== stage && "opacity-25",
              )}
              style={{ flexGrow: counts[stage] }}
            />
          ) : null,
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by stage">
        <FilterButton pressed={active === "all"} onClick={() => onChange("all")}>
          All <span className="tabular text-muted-foreground">{total}</span>
        </FilterButton>
        {STAGE_ORDER.map((stage) => (
          <FilterButton
            key={stage}
            pressed={active === stage}
            onClick={() => onChange(active === stage ? "all" : stage)}
            disabled={counts[stage] === 0 && active !== stage}
          >
            <span className={cn("h-2 w-2 rounded-full", STAGES[stage].bar)} aria-hidden />
            {STAGES[stage].label}
            <span className="tabular text-muted-foreground">{counts[stage]}</span>
          </FilterButton>
        ))}
      </div>
    </section>
  );
}

function FilterButton({
  pressed,
  children,
  ...rest
}: { pressed: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "body-5 inline-flex h-9 items-center gap-2 rounded-lg border px-3",
        "transition-[background-color,border-color,transform] duration-300 ease-out active:scale-[0.98]",
        "disabled:cursor-not-allowed disabled:opacity-40",
        pressed ? "border-foreground bg-foreground text-background [&_.text-muted-foreground]:text-background/60" : "bg-card hover:bg-accent",
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
