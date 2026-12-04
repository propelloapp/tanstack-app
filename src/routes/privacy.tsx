import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/data/site";
import { originOf, seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: ({ matches }) => seo({ title: "Privacy policy", description: `How ${site.name} handles your information.`, path: "/privacy", origin: originOf(matches) }),
  component: Privacy,
});

// A starting point, in plain words: have it read over for the app's real practices (what it
// collects, who it shares it with, how long it keeps it). Google and Stripe both ask for this page.
function Privacy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Privacy policy</h1>
      <div className="mt-6 space-y-4 text-muted-foreground">
        <p>
          {site.name} is run by {site.owner}. This page says what information the app handles and why.
        </p>
        <h2 className="pt-2 text-xl font-medium text-foreground">What we collect</h2>
        <p>The information you give us when you use the app, such as your email address and what you save in it, and basic technical data (like your browser and IP address) that comes with every web request.</p>
        <h2 className="pt-2 text-xl font-medium text-foreground">How we use it</h2>
        <p>To run the app, to keep it secure, and to get in touch with you about it. We don't sell your information.</p>
        <h2 className="pt-2 text-xl font-medium text-foreground">Who else sees it</h2>
        <p>The services the app is built on (hosting, email and payments) process it for us. They don't use it for their own purposes.</p>
        <h2 className="pt-2 text-xl font-medium text-foreground">Your choices</h2>
        <p>
          You can ask to see, correct or delete your information at any time: write to <a className="underline underline-offset-4" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        </p>
      </div>
    </main>
  );
}
