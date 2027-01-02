import { createFileRoute, redirect } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/sign-up")({
  beforeLoad: ({ context }) => {
    if (context.auth) throw redirect({ to: "/dashboard" });
  },
  head: () => seo({ title: "Create an account", noindex: true }),
  component: () => <AuthForm mode="sign-up" />,
});
