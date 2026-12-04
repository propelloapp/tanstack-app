import { createFileRoute } from "@tanstack/react-router";
import { publicPages } from "@/data/site";
import { getOrigin } from "@/lib/site";

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The public pages (data/site.ts). Add the app's own public pages there.
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const origin = await getOrigin();
        const urls = publicPages.map((p) => `  <url><loc>${xml(new URL(p, origin).toString())}</loc></url>`).join("\n");
        return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
          headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
        });
      },
    },
  },
});
