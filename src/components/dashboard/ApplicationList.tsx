import { DotsThree, EnvelopeSimple, PencilSimple, Trash } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { STAGES, STAGE_ORDER, daysSince, formatDate, lastTouch, needsFollowUp } from "@/lib/stages";
import { cn } from "@/lib/utils";
import { SOURCE_LABELS, type Application, type ApplicationStatus } from "@/types/application";

type Props = {
  items: Application[];
  onStageChange: (app: Application, stage: ApplicationStatus) => void;
  onEdit: (app: Application) => void;
  onDelete: (app: Application) => void;
};

export function ApplicationList({ items, onStageChange, onEdit, onDelete }: Props) {
  return (
    <>
      {/* desktop: real table, it's tabular data */}
      <div className="hidden overflow-hidden rounded-2xl border bg-card md:block">
        <table className="w-full text-left">
          <thead className="border-b bg-muted/60">
            <tr className="caption-4 text-muted-foreground">
              <th scope="col" className="px-4 py-3 font-medium">Company and role</th>
              <th scope="col" className="px-4 py-3 font-medium">Stage</th>
              <th scope="col" className="px-4 py-3 font-medium">Applied</th>
              <th scope="col" className="px-4 py-3 font-medium">Last contact</th>
              <th scope="col" className="hidden px-4 py-3 font-medium lg:table-cell">Source</th>
              <th scope="col" className="w-12 px-4 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.map((app) => (
              <tr key={app.id} className="transition-colors duration-300 hover:bg-muted/40">
                <td className="max-w-[280px] px-4 py-3">
                  <p className="body-4 truncate">{app.company}</p>
                  <p className="caption-2 truncate text-muted-foreground">{app.position}</p>
                </td>
                <td className="px-4 py-3">
                  <StageSelect app={app} onChange={onStageChange} />
                </td>
                <td className="body-6 tabular px-4 py-3 text-muted-foreground">{formatDate(app.submissionDate)}</td>
                <td className="px-4 py-3">
                  <LastContact app={app} />
                </td>
                <td className="body-6 hidden px-4 py-3 text-muted-foreground lg:table-cell">{SOURCE_LABELS[app.source]}</td>
                <td className="px-2 py-3">
                  <RowMenu app={app} onEdit={onEdit} onDelete={onDelete} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* mobile: stacked rows */}
      <ul className="flex flex-col gap-2 md:hidden">
        {items.map((app) => (
          <li key={app.id} className="flex flex-col gap-3 rounded-2xl border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="body-4 truncate">{app.company}</p>
                <p className="caption-2 truncate text-muted-foreground">{app.position}</p>
              </div>
              <RowMenu app={app} onEdit={onEdit} onDelete={onDelete} />
            </div>
            <div className="flex items-center justify-between gap-2">
              <StageSelect app={app} onChange={onStageChange} />
              <LastContact app={app} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function StageSelect({ app, onChange }: { app: Application; onChange: Props["onStageChange"] }) {
  return (
    <Select value={app.status} onValueChange={(v) => onChange(app, v as ApplicationStatus)}>
      <SelectTrigger
        aria-label={`Stage for ${app.company}`}
        className={cn("caption-4 h-8 w-auto gap-2 rounded-md border-0 px-2", STAGES[app.status].chip)}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="rounded-xl">
        {STAGE_ORDER.map((s) => (
          <SelectItem key={s} value={s} className="body-6">
            {STAGES[s].label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function LastContact({ app }: { app: Application }) {
  const late = needsFollowUp(app);
  const days = daysSince(lastTouch(app));
  return (
    <span className={cn("body-6 tabular inline-flex items-center gap-2", late ? "text-amber-800" : "text-muted-foreground")}>
      {late && <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden />}
      {days === 0 ? "Today" : days === 1 ? "Yesterday" : `${days} days ago`}
      {late && <span className="sr-only">, needs a follow up</span>}
    </span>
  );
}

function RowMenu({ app, onEdit, onDelete }: { app: Application; onEdit: Props["onEdit"]; onDelete: Props["onDelete"] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8" aria-label={`Actions for ${app.company}`}>
          <DotsThree size={20} weight="bold" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 rounded-xl">
        <DropdownMenuItem onSelect={() => onEdit(app)}>
          <PencilSimple className="mr-2" aria-hidden />
          Edit
        </DropdownMenuItem>
        {app.recruiterEmail && (
          <DropdownMenuItem asChild>
            <a href={`mailto:${app.recruiterEmail}`}>
              <EnvelopeSimple className="mr-2" aria-hidden />
              Email recruiter
            </a>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => onDelete(app)} className="text-red-700 focus:bg-red-50 focus:text-red-800">
          <Trash className="mr-2" aria-hidden />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
