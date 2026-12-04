import { createFileRoute } from "@tanstack/react-router";
import { auth } from "@/lib/auth.server";

const handle = ({ request }: { request: Request }) => auth(new URL(request.url).origin).handler(request);

export const Route = createFileRoute("/api/auth/$")({
  server: { handlers: { GET: handle, POST: handle } },
});
