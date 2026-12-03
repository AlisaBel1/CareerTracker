import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-6 px-6">
      <Logo />
      <div className="flex flex-col gap-3">
        <h1 className="heading-4">This page doesn't exist</h1>
        <p className="body-3 text-muted-foreground">
          The link might be old or mistyped. Your applications are safe, they're on the main page.
        </p>
      </div>
      <Link to="/" className={buttonVariants({ className: "self-start" })}>
        Go to my applications
      </Link>
    </main>
  );
}
