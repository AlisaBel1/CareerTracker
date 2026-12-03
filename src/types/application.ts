export type ApplicationStatus =
  | "applied"
  | "hr-call"
  | "technical"
  | "offer"
  | "rejected"
  | "no-response";

export type ApplicationSource =
  | "linkedin"
  | "company-website"
  | "referral"
  | "indeed"
  | "other";

export interface Application {
  id: string;
  company: string;
  position: string;
  /** yyyy-mm-dd */
  submissionDate: string;
  source: ApplicationSource;
  status: ApplicationStatus;
  recruiterName?: string | null;
  recruiterEmail?: string | null;
  recruiterPhone?: string | null;
  notes?: string | null;
  /** yyyy-mm-dd, last time I heard from them or wrote to them */
  lastContactDate?: string | null;
}

export type ApplicationInput = Omit<Application, "id">;

export const SOURCE_LABELS: Record<ApplicationSource, string> = {
  linkedin: "LinkedIn",
  "company-website": "Company website",
  referral: "Referral",
  indeed: "Indeed",
  other: "Other",
};
