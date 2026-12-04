import { createFileRoute } from "@tanstack/react-router";
import { getOrigin } from "@/lib/site";

// Everyone may read the public pages; the signed-in ones, the admin and the API are for people, not crawlers.
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () => {
        const origin = await getOrigin();
        return new Response(`User-agent: *\nAllow: /\nDisallow: /dashboard\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${new URL("/sitemap.xml", origin)}\n`, {
          headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
        });
      },
    },
  },
});
