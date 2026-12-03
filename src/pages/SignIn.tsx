import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FirebaseError } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { ArrowLeft, GoogleLogo } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/Logo";
import { auth, googleProvider } from "@/lib/firebase";
import { useSession } from "@/lib/session";

type Mode = "signin" | "signup";

// Firebase error codes -> something a person can act on
function explain(err: unknown): string {
  const code = err instanceof FirebaseError ? err.code : "";
  switch (code) {
    case "auth/email-already-in-use":
      return "There's already an account with this email. Sign in instead.";
    case "auth/invalid-email":
      return "That doesn't look like an email address.";
    case "auth/weak-password":
      return "Use at least 6 characters for the password.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Email or password is wrong.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a few minutes and try again.";
    case "auth/popup-closed-by-user":
      return "";
    case "auth/network-request-failed":
      return "No connection. Check your internet and try again.";
    default:
      return "Something went wrong on Firebase's side. Try again in a moment.";
  }
}

export default function SignIn() {
  const navigate = useNavigate();
  const { startGuest } = useSession();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<"email" | "google" | null>(null);
  const [error, setError] = useState("");

  const isSignUp = mode === "signup";

  useEffect(() => {
    document.title = isSignUp ? "Create account · Career Tracker" : "Sign in · Career Tracker";
  }, [isSignUp]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return setError("Enter your email address.");
    if (password.length < 6) return setError("Use at least 6 characters for the password.");

    setBusy("email");
    setError("");
    try {
      if (isSignUp) await createUserWithEmailAndPassword(auth, email.trim(), password);
      else await signInWithEmailAndPassword(auth, email.trim(), password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(explain(err));
    } finally {
      setBusy(null);
    }
  }

  async function withGoogle() {
    setBusy("google");
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/", { replace: true });
    } catch (err) {
      setError(explain(err));
    } finally {
      setBusy(null);
    }
  }

  function switchMode() {
    setMode(isSignUp ? "signin" : "signup");
    setError("");
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <main className="flex flex-col px-6 py-6 md:px-12">
        <div className="flex items-center justify-between">
          <Logo />
          <Link to="/" className="body-5 inline-flex items-center gap-2 rounded-lg text-muted-foreground hover:text-foreground">
            <ArrowLeft aria-hidden size={16} />
            Back
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-8 py-12">
          <div className="flex flex-col gap-2">
            <h1 className="heading-4">{isSignUp ? "Create your account" : "Sign in"}</h1>
            <p className="body-6 text-muted-foreground">
              {isSignUp
                ? "Your applications will sync across devices. Anything you added as a guest comes with you."
                : "Welcome back. Your list is where you left it."}
            </p>
          </div>

          <Button variant="secondary" onClick={withGoogle} disabled={busy !== null}>
            <GoogleLogo weight="bold" aria-hidden />
            {busy === "google" ? "Opening Google…" : "Continue with Google"}
          </Button>

          <div className="flex items-center gap-3" aria-hidden>
            <span className="h-px flex-1 bg-border" />
            <span className="caption-5 text-muted-foreground">or with email</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email" className="title-4">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!error}
                disabled={busy !== null}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password" className="title-4">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete={isSignUp ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-describedby={isSignUp ? "password-hint" : undefined}
                aria-invalid={!!error}
                disabled={busy !== null}
              />
              {isSignUp && (
                <p id="password-hint" className="caption-5 text-muted-foreground">
                  At least 6 characters
                </p>
              )}
            </div>

            {error && (
              <p role="alert" className="body-6 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-800">
                {error}
              </p>
            )}

            <Button type="submit" disabled={busy !== null} className="mt-2">
              {busy === "email" ? (isSignUp ? "Creating account…" : "Signing in…") : isSignUp ? "Create account" : "Sign in"}
            </Button>
          </form>

          <div className="flex flex-col gap-2">
            <p className="body-6 text-muted-foreground">
              {isSignUp ? "Already have an account?" : "New here?"}{" "}
              <button type="button" onClick={switchMode} className="body-4 rounded text-primary underline underline-offset-4">
                {isSignUp ? "Sign in" : "Create an account"}
              </button>
            </p>
            <p className="body-6 text-muted-foreground">
              Just looking?{" "}
              <button
                type="button"
                onClick={() => {
                  startGuest();
                  navigate("/");
                }}
                className="body-4 rounded text-primary underline underline-offset-4"
              >
                Continue without an account
              </button>
            </p>
          </div>
        </div>
      </main>

      <aside className="mint-fallback m-2 hidden flex-col justify-end rounded-3xl p-12 lg:flex" aria-hidden>
        <p className="heading-3 max-w-[480px] text-foreground/80">
          Seven quiet days.
          <br />
          That's when you write back.
        </p>
      </aside>
    </div>
  );
}
