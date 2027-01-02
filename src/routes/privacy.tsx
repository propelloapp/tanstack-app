import { DocumentPage } from "@/components/document";
import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/data/site";
import { originOf, seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: ({ matches }) => seo({ title: "Privacy policy", description: `How ${site.name} handles your information.`, path: "/privacy", origin: originOf(matches) }),
  component: Privacy,
});

// Review this page against the operator's actual practices before launch.
function Privacy() {
  return (
    <DocumentPage title="Privacy policy">
      <p>{site.name} stores your account details and notes so you can access them from different devices.</p>
      <h2>Your account</h2>
      <p>When you register, we store your name, email address and a password hash. We use a cookie to keep you signed in.</p>
      <h2>Your notes</h2>
      <p>We store your note titles, text and creation dates in Cloudflare D1. The app checks your session before showing or changing your notes.</p>
      <h2>Your device</h2>
      <p>Our hosting provider processes information such as your IP address and browser type when you connect. Sign out when you finish using a shared device.</p>
    </DocumentPage>
  );
}
