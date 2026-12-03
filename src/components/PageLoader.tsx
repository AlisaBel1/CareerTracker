// Shown for the split second while Firebase restores the session.
// Kept intentionally plain so it doesn't flash anything big.
export function PageLoader() {
  return (
    <div className="grid min-h-dvh place-items-center" role="status" aria-live="polite">
      <span className="sr-only">Loading</span>
      <div className="h-1 w-24 overflow-hidden rounded-full bg-border">
        <div className="h-full w-1/2 animate-[loader_1.2s_cubic-bezier(0.22,1,0.36,1)_infinite] rounded-full bg-primary" />
      </div>
    </div>
  );
}
