import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router";
import { site } from "@/data/site";
import { authState } from "@/lib/auth";
import { getOrigin } from "@/lib/site";
import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // Who is signed in and how sign-in is set up: every page gets it as `Route.useRouteContext().auth`.
  beforeLoad: async ({ context }) => ({ auth: await context.queryClient.ensureQueryData(authState) }),
  // Every page's absolute address starts from here: canonical links, the sitemap and social cards.
  loader: async () => ({ origin: await getOrigin() }),
  head: () => ({
    meta: [{ charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }, { name: "theme-color", content: "#ffffff" }],
    links: [{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }, { rel: "stylesheet", href: appCss }],
  }),
  component: RootComponent,
});

function Nav() {
  const { auth } = Route.useRouteContext();
  const link = "text-sm text-muted-foreground hover:text-foreground";
  return auth ? (
    <Link to="/dashboard" className={link}>Open the app</Link>
  ) : (
    <span className="flex items-center gap-4">
      <Link to="/sign-in" className={link}>Sign in</Link>
      <Link to="/sign-up" className={link}>Sign up</Link>
    </span>
  );
}

function RootComponent() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="flex min-h-screen flex-col">
          <header className="border-b">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
              <Link to="/" className="font-semibold">
                {site.name}
              </Link>
              <Nav />
            </nav>
          </header>
          <div className="flex-1">
            <Outlet />
          </div>
          <footer className="border-t">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-muted-foreground">
              <span>
                © {new Date().getFullYear()} {site.name}
              </span>
              <span className="flex gap-4">
                <Link to="/privacy" className="hover:text-foreground">
                  Privacy
                </Link>
                <Link to="/terms" className="hover:text-foreground">
                  Terms
                </Link>
              </span>
            </div>
          </footer>
        </div>
        <Scripts />
      </body>
    </html>
  );
}
