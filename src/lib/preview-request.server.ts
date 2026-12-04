/** Restore the browser-facing URL before routing, auth, or server functions read the request. */
export function restorePreviewRequest(request: Request): Request {
  const origin = request.headers.get("x-propello-preview-origin");
  if (!origin) return request;

  const preview = URL.parse(origin);
  if (!preview || preview.origin !== origin || (preview.protocol !== "https:" && preview.protocol !== "http:")) return request;

  const url = new URL(request.url);
  const restored = new Request(origin + url.pathname + url.search, request);
  const { headers } = restored;
  headers.set("host", preview.host);
  headers.set("x-forwarded-host", preview.host);
  headers.set("x-forwarded-proto", preview.protocol.slice(0, -1));
  // The gateway marks only the matching browser Origin it translated for upstream compatibility.
  if (headers.get("x-propello-original-origin") === origin) headers.set("origin", origin);
  headers.delete("x-propello-preview-origin");
  headers.delete("x-propello-original-origin");

  return restored;
}
