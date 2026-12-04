import { queryOptions } from "@tanstack/react-query";
import { createServerFn, createServerOnlyFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { auth } from "./auth.server";

const getSession = createServerOnlyFn(async () => {
  const request = getRequest();
  return auth(new URL(request.url).origin).api.getSession({ headers: request.headers });
});

const getAuthState = createServerFn({ method: "GET" }).handler(async () => {
  const session = await getSession();
  return session ? { id: session.user.id, email: session.user.email } : null;
});

export const authState = queryOptions({ queryKey: ["auth"], queryFn: () => getAuthState(), staleTime: 30_000 });

export const currentUserId = createServerOnlyFn(async () => {
  const session = await getSession();
  if (!session) throw new Response("Sign in to continue.", { status: 401 });
  return session.user.id;
});
