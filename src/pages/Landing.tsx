import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BellRinging, Cloud, Notebook, UserCircle } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Logo } from "@/components/Logo";
import { ProductPreview } from "@/components/landing/ProductPreview";
import { TaglineReveal } from "@/components/landing/TaglineReveal";
import { useReveal } from "@/hooks/useReveal";
import { useSession } from "@/lib/session";
import { STAGES } from "@/lib/stages";
import { cn } from "@/lib/utils";

const HeroGradient = lazy(() => import("@/components/landing/HeroGradient"));

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const faq = [
  {
    q: "Is it free?",
    a: "Yes. Career Tracker is a personal project and there is no paid plan.",
  },
  {
    q: "Do I need an account?",
    a: "No. Press Start tracking and your applications are saved in this browser. Create an account when you want the same list on another device.",
  },
  {
    q: "What happens to my guest list when I sign up?",
    a: "The first time you sign in on that browser, everything you added as a guest is moved into your account and removed from the browser.",
  },
  {
    q: "Where is my data stored?",
    a: "As a guest, in your browser's local storage. With an account, in Google Firebase, and only your account can read it.",
  },
  {
    q: "When does an application need a follow up?",
    a: "When it is in Applied, HR call or Technical and nothing has happened for 7 days. Mark it as contacted and the 7 days start again.",
  },
  {
    q: "How do I delete my data?",
    a: "Delete any application from its menu in the list. Guest data also disappears if you clear this site's data in your browser settings.",
  },
];

export default function Landing() {
  const { startGuest } = useSession();
  const [gradient, setGradient] = useState<"off" | "still" | "moving">("off");
  useReveal();

  useEffect(() => {
    document.title = "Career Tracker: keep every job application moving";
    if (!canUseWebGL()) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setGradient(reduce ? "still" : "moving");
  }, []);

  const start = (
    <Button size="lg" onClick={startGuest}>
      Start tracking
    </Button>
  );

  return (
    <div className="bg-card">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-foreground px-3 py-2 text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      {/* nav floats over the hero */}
      <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <nav
          aria-label="Main"
          className="flex items-center gap-6 rounded-2xl border border-white/60 bg-white/70 py-2 pl-3 pr-2 shadow-sm backdrop-blur-md"
        >
          <Logo />
          <div className="hidden items-center gap-6 md:flex">
            <a href="#how" className="body-5 text-muted-foreground transition-colors duration-300 hover:text-foreground">
              How it works
            </a>
            <a href="#faq" className="body-5 text-muted-foreground transition-colors duration-300 hover:text-foreground">
              Questions
            </a>
          </div>
          <Link to="/signin" className={buttonVariants({ variant: "secondary", size: "sm" })}>
            Sign in
          </Link>
        </nav>
      </header>

      <main id="main">
        {/* hero */}
        <section className="p-2">
          <div className="mint-fallback relative isolate overflow-hidden rounded-3xl">
            {gradient !== "off" && (
              <Suspense fallback={null}>
                <HeroGradient still={gradient === "still"} />
              </Suspense>
            )}

            <div className="container relative grid min-h-[calc(100dvh-1rem)] items-center gap-12 pb-16 pt-32 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
              <div className="flex max-w-[680px] flex-col gap-6">
                <h1 className="heading-1 ink-gradient pb-1">
                  Keep every
                  <br />
                  job application
                  <br />
                  moving forward
                </h1>
                <p className="body-3 max-w-[560px] text-zinc-700 md:text-lg">
                  Track where each application stands, who you spoke to and when it's time to follow up.
                  Free, and it works without an account.
                </p>
                <div className="flex flex-col items-start gap-3">
                  {start}
                  <p className="caption-2 text-zinc-700">No sign up needed. Your list stays in this browser until you create an account.</p>
                </div>
              </div>

              <ProductPreview className="w-full max-w-[480px] justify-self-center lg:justify-self-end" />
            </div>
          </div>
        </section>

        {/* tagline */}
        <section className="container py-24">
          <TaglineReveal
            lines={[
              "Most applications don't end with a no.",
              "They end in silence.",
              "Career Tracker tells you when to follow up.",
            ]}
          />
        </section>

        {/* how it works: it really is a sequence, so the numbers stay */}
        <section id="how" className="scroll-mt-24 border-y bg-background py-24">
          <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start" data-reveal>
              <h2 className="heading-3">How it works</h2>
              <p className="body-3 max-w-[420px] text-muted-foreground">
                Three things to keep up to date. The app does the counting and the reminding.
              </p>
            </div>

            <ol className="flex flex-col gap-6">
              <Step n={1} title="Add the application" text="Company, role, the date you applied and where you found the job. Recruiter details if you have them.">
                <div className="flex flex-col gap-2 rounded-xl border bg-card p-3">
                  <span className="caption-4 text-muted-foreground">Company</span>
                  <span className="body-5 rounded-lg border px-3 py-2">Nordlys Systems</span>
                  <span className="caption-4 text-muted-foreground">Role</span>
                  <span className="body-5 rounded-lg border px-3 py-2">Junior frontend developer</span>
                </div>
              </Step>

              <Step n={2} title="Move it through the stages" text="Change the stage right from the list when something happens. The pipeline at the top shows where your search stands.">
                <div className="flex flex-wrap items-center gap-2">
                  {(["applied", "hr-call", "technical", "offer"] as const).map((s, i) => (
                    <span key={s} className="flex items-center gap-2">
                      <span className={cn("caption-4 rounded-md px-2 py-1", STAGES[s].chip)}>{STAGES[s].label}</span>
                      {i < 3 && <span aria-hidden className="h-px w-4 bg-border" />}
                    </span>
                  ))}
                </div>
              </Step>

              <Step n={3} title="Follow up on time" text="Seven quiet days and the application shows up in your follow up list. Write to them, press Contacted, done.">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3">
                  <span className="body-5">Baltic Pay</span>
                  <span className="caption-4 text-amber-900">9 days quiet</span>
                </div>
              </Step>
            </ol>
          </div>
        </section>

        {/* details: deliberately not three identical cards */}
        <section className="container py-24">
          <h2 className="heading-3 max-w-[680px]" data-reveal>
            Made for an actual job search,
            <br />
            not a spreadsheet you stop updating
          </h2>

          <div className="mt-12 grid gap-4 lg:grid-cols-2" data-reveal>
            <div className="flex flex-col justify-between gap-8 rounded-2xl bg-foreground p-8 text-background">
              <UserCircle size={32} aria-hidden />
              <div className="flex flex-col gap-2">
                <h3 className="heading-5">Starts before you sign up</h3>
                <p className="body-3 text-background/70">
                  Guest mode saves everything in your browser. When you create an account, the list moves with you.
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              <Feature icon={Cloud} title="Same list on every device" text="Sign in with email or Google and changes sync live between your laptop and phone." />
              <Feature icon={Notebook} title="Contacts stay with the job" text="Recruiter name, email, phone and your notes sit next to the application they belong to." />
              <Feature icon={BellRinging} title="Reminders without notifications" text="Nothing pings you. The follow up list is simply there when you open the app." />
            </div>
          </div>
        </section>

        {/* faq */}
        <section id="faq" className="scroll-mt-24 border-t bg-background py-24">
          <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <h2 className="heading-3" data-reveal>
              Questions
            </h2>
            <Accordion type="single" collapsible className="border-t">
              {faq.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="title-2 py-6 text-left hover:no-underline">{item.q}</AccordionTrigger>
                  <AccordionContent className="body-3 max-w-[600px] pb-6 text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* final call to action, same button as the hero */}
        <section className="p-2">
          <div className="mint-fallback flex flex-col items-start gap-6 rounded-3xl px-6 py-24 md:items-center md:text-center">
            <h2 className="heading-2 max-w-[680px]">
              Add your first application
              <br />
              in under a minute
            </h2>
            {start}
          </div>
        </section>
      </main>

      <footer className="container flex flex-col gap-4 py-12 md:flex-row md:items-center md:justify-between">
        <Logo />
        <p className="caption-2 text-muted-foreground">
          Built by Alisa Biliavska.{" "}
          <a
            href="https://github.com/AlisaBel1/CareerTracker"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Source on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}

function Step({ n, title, text, children }: { n: number; title: string; text: string; children: React.ReactNode }) {
  return (
    <li className="grid gap-4 rounded-2xl border bg-card p-6 md:grid-cols-[auto_1fr]" data-reveal>
      <span className="title-3 tabular grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground">{n}</span>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="heading-6">{title}</h3>
          <p className="body-3 text-muted-foreground">{text}</p>
        </div>
        {children}
      </div>
    </li>
  );
}

function Feature({ icon: Icon, title, text }: { icon: React.ElementType; title: string; text: string }) {
  return (
    <div className="flex gap-4 rounded-2xl border p-6">
      <Icon size={24} className="shrink-0 text-primary" aria-hidden />
      <div className="flex flex-col gap-1">
        <h3 className="title-2">{title}</h3>
        <p className="body-6 text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}
