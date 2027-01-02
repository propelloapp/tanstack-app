import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Footer, Wordmark } from "@/components/brand";
import { site } from "@/data/site";

export function DocumentPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-svh w-[89%] max-w-6xl flex-col">
      <header className="flex items-center justify-between gap-3 py-7">
        <Wordmark />
        <Link to="/" className="link text-sm">Home</Link>
      </header>
      <main id="main" className="mx-auto w-full max-w-2xl flex-1 py-12 sm:py-20">
        <h1 className="heading">{title}</h1>
        <div className="mt-7 space-y-4 leading-relaxed text-muted-foreground [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground">
          {children}
          {site.contactEmail && (
            <p>Contact {site.owner || site.name} at <a href={`mailto:${site.contactEmail}`} className="link">{site.contactEmail}</a>.</p>
          )}
        </div>
      </main>
      <div className="border-t text-muted-foreground"><Footer /></div>
    </div>
  );
}
