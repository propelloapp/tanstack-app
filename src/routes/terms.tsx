import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/data/site";
import { originOf, seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: ({ matches }) => seo({ title: "Terms of service", description: `The terms for using ${site.name}.`, path: "/terms", origin: originOf(matches) }),
  component: Terms,
});

// A starting point, in plain words: have it read over for what the app really does (what's free,
// what's paid, what isn't allowed). Google and Stripe both ask for this page.
function Terms() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Terms of service</h1>
      <div className="mt-6 space-y-4 text-muted-foreground">
        <p>
          By using {site.name} you agree to these terms. {site.name} is run by {site.owner}.
        </p>
        <h2 className="pt-2 text-xl font-medium text-foreground">Using the app</h2>
        <p>Use it lawfully and don't try to break it or get into other people's accounts. You're responsible for what you put in it and for keeping your sign-in details safe.</p>
        <h2 className="pt-2 text-xl font-medium text-foreground">Payments</h2>
        <p>Where the app charges for something, the price is shown before you pay, and payments are handled by our payment provider.</p>
        <h2 className="pt-2 text-xl font-medium text-foreground">No guarantees</h2>
        <p>We work to keep the app running and correct, but we can't promise it will always be available or error free.</p>
        <h2 className="pt-2 text-xl font-medium text-foreground">Contact</h2>
        <p>
          Questions about these terms: <a className="underline underline-offset-4" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        </p>
      </div>
    </main>
  );
}
