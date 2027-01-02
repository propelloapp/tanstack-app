import { Link } from "@tanstack/react-router";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Footer, Wordmark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const signup = mode === "sign-up";
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    if (signup && !name) {
      setError("Enter your name.");
      return;
    }
    setError("");
    setPending(true);
    try {
      const result = signup
        ? await authClient.signUp.email({ name, email, password })
        : await authClient.signIn.email({ email, password });
      if (!result.error) {
        // Start with a fresh server session and no cached data from the previous user.
        window.location.replace("/dashboard");
        return;
      }
      if (result.error.code === "INVALID_EMAIL_OR_PASSWORD") {
        setError("Check your email address and password and try again.");
      } else if (result.error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
        setError("This email is already registered. Sign in to open your notes.");
      } else {
        setError(result.error.message || "We couldn’t complete your request. Please try again.");
      }
    } catch {
      setError("Couldn’t connect. Check your connection and try again.");
    }
    setPending(false);
  }

  return (
    <div className="page">
      <header className="flex justify-center py-7 sm:py-10"><Wordmark /></header>
      <main id="main" className="flex flex-1 items-center justify-center py-6 sm:pb-14">
        <div className="w-full max-w-[25rem]">
          <h1 className="heading text-center">{signup ? "Create an account" : "Welcome back"}</h1>
          <p className="mt-3 text-center text-muted-foreground">
            {signup ? "Already have an account? " : "New here? "}
            <Link className="link" to={signup ? "/sign-in" : "/sign-up"}>
              {signup ? "Sign in" : "Create an account"}
            </Link>
          </p>
          <form className="mt-9 grid gap-5" onSubmit={submit} aria-busy={pending}>
            {signup && (
              <div className="grid gap-2.5">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" name="name" required autoComplete="name" maxLength={100} />
              </div>
            )}
            <div className="grid gap-2.5">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" name="email" type="email" required autoComplete="email" autoCapitalize="none" />
            </div>
            <div className="grid gap-2.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input id="password" name="password" className="pr-12" type={visible ? "text" : "password"}
                  autoComplete={signup ? "new-password" : "current-password"} required
                  minLength={signup ? 8 : undefined} maxLength={signup ? 128 : undefined}
                  aria-describedby={signup ? "password-hint" : undefined} />
                <button className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-lg text-muted-foreground hover:text-foreground"
                  type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>
                  {visible ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
              {signup && <p id="password-hint" className="text-sm text-muted-foreground">Use at least 8 characters.</p>}
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="mt-1 h-12 w-full text-base" disabled={pending}>
              {pending && <LoaderCircle className="animate-spin" aria-hidden="true" />}
              {signup ? (pending ? "Creating account…" : "Create account") : (pending ? "Signing in…" : "Sign in")}
            </Button>
          </form>
          {signup && (
            <p className="mt-5 text-center text-sm leading-relaxed text-muted-foreground">
              By creating an account, you agree to our <Link className="underline underline-offset-3" to="/terms">Terms</Link> and
              acknowledge our <Link className="underline underline-offset-3" to="/privacy">Privacy policy</Link>.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
