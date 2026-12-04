import { queryOptions } from "@tanstack/react-query";
import { createServerFn, createServerOnlyFn } from "@tanstack/react-start";
import { getRequestHeaders, getRequestUrl } from "@tanstack/react-start/server";
import { auth } from "./auth.server";

const getSession = createServerOnlyFn(async () => auth(getRequestUrl().origin).api.getSession({ headers: getRequestHeaders() }));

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
