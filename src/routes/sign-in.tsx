import { createFileRoute, redirect } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/sign-in")({
  beforeLoad: ({ context }) => {
    if (context.auth) throw redirect({ to: "/dashboard" });
  },
  head: () => seo({ title: "Sign in", noindex: true }),
  component: () => <AuthForm mode="sign-in" />,
});
