import { Check } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { daysSince, lastTouch } from "@/lib/stages";
import type { Application } from "@/types/application";

type Props = {
  items: Application[];
  onContacted: (app: Application) => void;
};

export function FollowUps({ items, onContacted }: Props) {
  if (items.length === 0) return null;

  // longest silence first, that's the one most likely to go cold
  const sorted = [...items].sort((a, b) => daysSince(lastTouch(b)) - daysSince(lastTouch(a)));

  return (
    <section aria-labelledby="followups-title" className="rounded-2xl border border-amber-200 bg-amber-50 p-4 md:p-6">
      <div className="flex flex-col gap-1">
        <h2 id="followups-title" className="title-2 text-amber-950">
          {items.length === 1 ? "1 application needs a follow up" : `${items.length} applications need a follow up`}
        </h2>
        <p className="body-6 text-amber-900">No news for a week or more. A short check in email is usually enough.</p>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {sorted.map((app) => (
          <li key={app.id} className="flex items-center justify-between gap-3 rounded-xl bg-card px-3 py-2">
            <div className="min-w-0">
              <p className="body-5 truncate">{app.company}</p>
              <p className="caption-5 tabular text-amber-900">{daysSince(lastTouch(app))} days quiet</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {app.recruiterEmail && (
                <Button variant="ghost" size="sm" asChild>
                  <a href={`mailto:${app.recruiterEmail}?subject=${encodeURIComponent(`${app.position} application`)}`}>
                    Write
                  </a>
                </Button>
              )}
              <Button variant="secondary" size="sm" onClick={() => onContacted(app)}>
                <Check weight="bold" aria-hidden />
                Contacted
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
