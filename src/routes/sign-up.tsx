import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export const Route = createFileRoute("/sign-up")({
  head: () => ({ meta: [{ title: "Create an account" }, { name: "robots", content: "noindex" }] }),
  component: AuthPage,
});

function AuthPage() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    try {
      const result = await authClient.signUp.email({ name: String(form.get("name")), email: String(form.get("email")), password: String(form.get("password")) });
      if (result.error) setError(result.error.message ?? "Please try again.");
      else window.location.assign("/dashboard");
    } catch {
      setError("Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto max-w-sm px-6 py-16">
      <h1 className="text-2xl font-semibold">Create an account</h1>
      <form className="mt-6 grid gap-4" onSubmit={submit}>
        <label className="grid gap-2">Name<Input name="name" required autoComplete="name" /></label>
        <label className="grid gap-2">Email<Input type="email" name="email" required autoComplete="email" /></label>
        <label className="grid gap-2">Password<Input type="password" name="password" required minLength={8} autoComplete="new-password" /></label>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={pending}>Create an account</Button>
      </form>
      <Link to="/sign-in" className="mt-4 inline-block text-sm underline">Sign in</Link>
    </main>
  );
}
