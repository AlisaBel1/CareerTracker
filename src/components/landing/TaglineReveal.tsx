import { useEffect, useRef } from "react";

/**
 * Big statement where each word goes from faded to full color as it crosses
 * ~60% of the viewport height. Lines are passed separately so the breaks
 * land where the sentence breaks, not wherever the width runs out.
 */
export function TaglineReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const words = ref.current?.querySelectorAll<HTMLElement>("[data-word]");
    if (!words?.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      words.forEach((w) => (w.dataset.on = "true"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.on = "true";
            io.unobserve(e.target);
          }
        }
      },
      // the "trigger line" is 40% up from the bottom of the screen
      { rootMargin: "0px 0px -40% 0px" },
    );
    words.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, []);

  return (
    <p ref={ref} className="heading-3 max-w-[680px]">
      {lines.map((line, i) => (
        <span key={i} className="block">
          {line.split(" ").map((word, j) => (
            <span
              key={j}
              data-word
              className="text-foreground/30 transition-colors duration-500 ease-out data-[on=true]:text-foreground"
            >
              {word}{" "}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}
