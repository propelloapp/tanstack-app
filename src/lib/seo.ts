import { site } from "@/data/site";

/**
 * A page's <head>: title, description, canonical, Open Graph and Twitter tags. `origin` is the
 * app's address (the root route's loader gives it), `path` the page's own.
 */
export function seo({ title, description = site.description, path = "/", origin, noindex = false }: { title?: string; description?: string; path?: string; origin?: string; noindex?: boolean }) {
  const full = title ? `${title} · ${site.name}` : `${site.name}: ${site.tagline}`;
  const url = origin ? new URL(path, origin).toString() : undefined;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:site_name", content: site.name },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      ...(url ? [{ property: "og:url", content: url }] : []),
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}

/** The app's address from the root route's loader, for a page's head (`head: ({ matches }) => seo({ origin: originOf(matches) })`). */
export const originOf = (matches: { routeId: string; loaderData?: unknown }[]) => (matches.find((m) => m.routeId === "__root__")?.loaderData as { origin?: string } | undefined)?.origin;
