import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

// Three stops on a line: applied, interview, offer.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("h-6 w-6", className)}>
      <rect width="24" height="24" rx="6" fill="currentColor" />
      <path d="M5 12h14" stroke="#fff" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
      <circle cx="6" cy="12" r="2" fill="#fff" fillOpacity=".6" />
      <circle cx="12" cy="12" r="2" fill="#fff" fillOpacity=".8" />
      <circle cx="18" cy="12" r="2.5" fill="#94FFD1" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("inline-flex items-center gap-2 rounded-lg text-primary", className)}>
      <LogoMark />
      <span className="body-1 text-foreground">Career Tracker</span>
    </Link>
  );
}
