import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "@/components/ui/sonner";
import { AppHeader } from "@/components/dashboard/AppHeader";
import { ApplicationForm } from "@/components/dashboard/ApplicationForm";
import { ApplicationList } from "@/components/dashboard/ApplicationList";
import { FollowUps } from "@/components/dashboard/FollowUps";
import { Pipeline, type Filter } from "@/components/dashboard/Pipeline";
import { EmptyState, ListSkeleton, NoMatches } from "@/components/dashboard/States";
import { useApplications } from "@/hooks/useApplications";
import { useSession } from "@/lib/session";
import { ACTIVE_STAGES, STAGES, STAGE_ORDER, needsFollowUp, todayISO } from "@/lib/stages";
import type { Application, ApplicationInput, ApplicationStatus } from "@/types/application";

export default function Dashboard() {
  const { session, signOut } = useSession();
  const user = session.status === "user" ? session.user : null;
  const { applications, isLoading, error, addApplication, updateApplication, deleteApplication } = useApplications(
    user?.uid ?? null,
  );

  const [filter, setFilter] = useState<Filter>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Application | undefined>();
  const [toDelete, setToDelete] = useState<Application | null>(null);

  useEffect(() => {
    document.title = "My applications · Career Tracker";
  }, []);

  const counts = useMemo(() => {
    const c = Object.fromEntries(STAGE_ORDER.map((s) => [s, 0])) as Record<ApplicationStatus, number>;
    for (const app of applications) c[app.status]++;
    return c;
  }, [applications]);

  const followUps = useMemo(() => applications.filter(needsFollowUp), [applications]);
  const active = ACTIVE_STAGES.reduce((sum, s) => sum + counts[s], 0);
  const visible = filter === "all" ? applications : applications.filter((a) => a.status === filter);

  function openNew() {
    setEditing(undefined);
    setFormOpen(true);
  }

  function openEdit(app: Application) {
    setEditing(app);
    setFormOpen(true);
  }

  // every write goes through here so failures always surface the same way
  async function run(action: () => Promise<void>, done: string) {
    try {
      await action();
      toast(done);
    } catch (err) {
      console.error(err);
      toast("Couldn't save. Check your connection and try again.");
      throw err;
    }
  }

  async function save(data: ApplicationInput) {
    if (editing) await run(() => updateApplication(editing.id, data), `${data.company} updated`);
    else await run(() => addApplication(data), `${data.company} added`);
    setFormOpen(false);
  }

  function changeStage(app: Application, stage: ApplicationStatus) {
    // moving to a new stage means you just heard from them
    run(() => updateApplication(app.id, { status: stage, lastContactDate: todayISO() }), `${app.company} moved to ${STAGES[stage].label}`).catch(() => {});
  }

  function markContacted(app: Application) {
    run(() => updateApplication(app.id, { lastContactDate: todayISO() }), `${app.company} marked as contacted`).catch(() => {});
  }

  async function confirmDelete() {
    if (!toDelete) return;
    const app = toDelete;
    setToDelete(null);
    await run(() => deleteApplication(app.id), `${app.company} deleted`).catch(() => {});
  }

  return (
    <div className="min-h-dvh pb-24">
      <AppHeader email={user?.email ?? null} onAdd={openNew} onSignOut={signOut} />

      <main className="container flex flex-col gap-6 pt-8 md:pt-12">
        <div className="flex flex-col gap-2">
          <h1 className="heading-4">My applications</h1>
          {applications.length > 0 && (
            <p className="body-3 tabular text-muted-foreground">
              {applications.length} tracked, {active} still in play
              {counts.offer > 0 && `, ${counts.offer} ${counts.offer === 1 ? "offer" : "offers"}`}
            </p>
          )}
        </div>

        {!user && (
          <p className="body-6 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border bg-card px-4 py-3">
            <span className="text-muted-foreground">Guest mode. Your list is saved in this browser only.</span>
            <Link to="/signin" className="body-4 text-primary underline underline-offset-4">
              Create an account to keep it
            </Link>
          </p>
        )}

        {error && (
          <p role="alert" className="body-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800">
            {error}
          </p>
        )}

        {isLoading ? (
          <ListSkeleton />
        ) : applications.length === 0 ? (
          <EmptyState onAdd={openNew} />
        ) : (
          <>
            <Pipeline counts={counts} total={applications.length} active={filter} onChange={setFilter} />
            {filter === "all" && <FollowUps items={followUps} onContacted={markContacted} />}
            {visible.length > 0 ? (
              <ApplicationList items={visible} onStageChange={changeStage} onEdit={openEdit} onDelete={setToDelete} />
            ) : (
              <NoMatches onReset={() => setFilter("all")} />
            )}
          </>
        )}
      </main>

      <ApplicationForm open={formOpen} onOpenChange={setFormOpen} onSubmit={save} initial={editing} />

      <AlertDialog open={!!toDelete} onOpenChange={(open) => !open && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="heading-6">Delete {toDelete?.company}?</AlertDialogTitle>
            <AlertDialogDescription className="body-6">
              The application, recruiter details and notes are removed. This can't be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel className="rounded-lg">Keep it</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
