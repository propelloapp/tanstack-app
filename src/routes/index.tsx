import { createFileRoute, Link } from "@tanstack/react-router";
import { PencilLine } from "lucide-react";
import { Footer, Notebook, Wordmark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { originOf, seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: ({ matches }) => seo({ path: "/", origin: originOf(matches) }),
  component: Home,
});

function Home() {
  const { auth } = Route.useRouteContext();
  return (
    <div className="page">
      <header className="flex items-center justify-between py-6 md:py-9">
        <Wordmark />
        {!auth && <Link to="/sign-in" className="rounded-full border-[1.5px] border-foreground px-6 py-2.5 text-sm font-semibold hover:bg-white">Sign in</Link>}
      </header>
      <main id="main" className="grid flex-1 items-center justify-items-center gap-10 py-8 md:grid-cols-2 md:gap-4 md:pb-16">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="max-w-[4.8em] font-display text-[clamp(4.2rem,8.6vw,7.7rem)] leading-[.94] font-bold tracking-[-.065em]">
            {site.tagline}
          </h1>
          <p className="mt-6 max-w-[21em] text-lg leading-relaxed text-muted-foreground lg:text-xl">
            {site.description}
          </p>
          <Button asChild size="lg" className="mt-8 h-14 gap-3 text-base has-[>svg]:px-8">
            <Link to={auth ? "/dashboard" : "/sign-up"}>
              <PencilLine className="size-5" aria-hidden="true" />
              {auth ? "Open my notes" : "Create an account"}
            </Link>
          </Button>
        </div>
        <Notebook className="w-[min(66vw,17rem)] md:w-[92%] md:max-w-[32rem]" />
      </main>
      <Footer />
    </div>
  );
}
