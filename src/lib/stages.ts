import type { Application, ApplicationStatus } from "@/types/application";

type Stage = {
  label: string;
  /** chip text + background */
  chip: string;
  /** solid color for the pipeline bar and dots */
  bar: string;
};

// Order matters: this is the order the pipeline bar is drawn in.
export const STAGES: Record<ApplicationStatus, Stage> = {
  applied: { label: "Applied", chip: "bg-zinc-100 text-zinc-700", bar: "bg-zinc-400" },
  "hr-call": { label: "HR call", chip: "bg-sky-50 text-sky-800", bar: "bg-sky-500" },
  technical: { label: "Technical", chip: "bg-violet-50 text-violet-800", bar: "bg-violet-500" },
  offer: { label: "Offer", chip: "bg-lime-100 text-lime-900", bar: "bg-lime-500" },
  rejected: { label: "Rejected", chip: "bg-red-50 text-red-800", bar: "bg-red-400" },
  "no-response": { label: "No response", chip: "bg-amber-50 text-amber-900", bar: "bg-amber-400" },
};

export const STAGE_ORDER = Object.keys(STAGES) as ApplicationStatus[];

/** Stages where the ball is still in play. */
export const ACTIVE_STAGES: ApplicationStatus[] = ["applied", "hr-call", "technical"];

export const FOLLOW_UP_AFTER_DAYS = 7;

const DAY = 24 * 60 * 60 * 1000;

export function todayISO() {
  // local date, not UTC, otherwise late evening in Vilnius becomes "tomorrow"
  const d = new Date();
  const offset = d.getTimezoneOffset() * 60 * 1000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 10);
}

export function daysSince(isoDate: string) {
  const then = new Date(`${isoDate.slice(0, 10)}T00:00:00`);
  const now = new Date(`${todayISO()}T00:00:00`);
  return Math.max(0, Math.round((now.getTime() - then.getTime()) / DAY));
}

export function lastTouch(app: Application) {
  return app.lastContactDate || app.submissionDate;
}

export function needsFollowUp(app: Application) {
  if (!ACTIVE_STAGES.includes(app.status)) return false;
  return daysSince(lastTouch(app)) >= FOLLOW_UP_AFTER_DAYS;
}

export function formatDate(isoDate: string) {
  return new Date(`${isoDate.slice(0, 10)}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}
