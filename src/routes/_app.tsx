import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { Footer, Wordmark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export const Route = createFileRoute("/_app")({
  beforeLoad: ({ context }) => {
    if (!context.auth) throw redirect({ to: "/sign-in" });
    return { user: context.auth };
  },
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  component: AppLayout,
});

function AppLayout() {
  const { user } = Route.useRouteContext();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  async function signOut() {
    setFailed(false);
    setPending(true);
    try {
      const result = await authClient.signOut();
      if (!result.error) {
        window.location.replace("/");
        return;
      }
    } catch {
      // Keep the current page available if the connection was interrupted.
    }
    setPending(false);
    setFailed(true);
  }
  return (
    <div className="mx-auto flex min-h-svh w-[90%] max-w-5xl flex-col">
      <header className="flex items-center justify-between gap-2 border-b py-5">
        <Wordmark />
        <div className="flex min-w-0 items-center gap-5">
          <span className="hidden truncate text-sm text-muted-foreground sm:block">{user.email}</span>
          <Button variant="ghost" className="h-11 px-2" onClick={signOut} disabled={pending}>
            <LogOut aria-hidden="true" />Sign out
          </Button>
        </div>
      </header>
      {failed && <p role="alert" className="pt-4 text-destructive">Couldn’t sign out. Please try again.</p>}
      <Outlet />
      <div className="border-t text-muted-foreground"><Footer /></div>
    </div>
  );
}
