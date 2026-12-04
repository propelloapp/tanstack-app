import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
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
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between gap-4 text-sm">
        <p>{user.email}</p>
        <Button variant="outline" onClick={async () => {
          const response = await authClient.signOut();
          if (!response.error) window.location.assign("/");
        }}>Sign out</Button>
      </div>
      <Outlet />
    </div>
  );
}
