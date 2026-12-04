import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { originOf, seo } from "@/lib/seo";

// Server-rendered: search engines and link previews get the whole page, head included.
export const Route = createFileRoute("/")({
  head: ({ matches }) => seo({ path: "/", origin: originOf(matches) }),
  component: Home,
});

function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">{site.tagline}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">{site.description}</p>
      <div className="mt-8 flex gap-3">
        <Button asChild size="lg">
          <Link to="/dashboard">Open the app</Link>
        </Button>
      </div>
    </main>
  );
}
