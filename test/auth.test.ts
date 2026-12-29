import { expect, test } from "vitest";
import { auth } from "@/lib/auth.server";
import { restorePreviewRequest } from "@/lib/preview-request.server";

test("creates an account, reads its session, and signs in again", async () => {
  const app = auth("https://app.example.com");
  const registered = await app.api.signUpEmail({
    body: { email: "reader@example.com", password: "sample-password", name: "Reader" },
    returnHeaders: true,
  });
  const cookie = registered.headers.get("set-cookie")?.split(";")[0];
  expect(cookie).toBeTruthy();
  const session = await app.api.getSession({ headers: new Headers({ cookie: cookie! }) });
  expect(session?.user.email).toBe("reader@example.com");
  const signIn = (password: string) => app.api.signInEmail({ body: { email: "reader@example.com", password } });
  expect((await signIn("sample-password")).user.email).toBe("reader@example.com");
  await expect(signIn("wrong-password")).rejects.toThrow("Invalid email or password");
});

test("preview auth uses the public URL for callbacks and HTTPS sessions", async () => {
  const preview = "https://reading-list-preview.propello.space";
  const sandbox = "http://127.0.0.1:3000";
  const request = restorePreviewRequest(new Request(`${sandbox}/api/auth/sign-up/email`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: sandbox,
      "x-propello-preview-origin": preview,
      "x-propello-original-origin": preview,
    },
    body: JSON.stringify({
      email: "preview-reader@example.com",
      password: "sample-password",
      name: "Preview Reader",
      callbackURL: `${preview}/dashboard`,
    }),
  }));
  expect(request.url).toBe(`${preview}/api/auth/sign-up/email`);
  expect(request.headers.get("origin")).toBe(preview);
  expect(request.headers.has("x-propello-preview-origin")).toBe(false);
  expect(request.headers.has("x-propello-original-origin")).toBe(false);
  const app = auth(new URL(request.url).origin);
  const registered = await app.handler(request);
  expect(registered.status).toBe(200);
  const cookies = registered.headers.getSetCookie();
  const sessionCookie = cookies.find((cookie) => cookie.startsWith("__Secure-better-auth.session_token="));
  expect(sessionCookie?.split("; ")).toContain("Secure");
  const session = await app.api.getSession({ headers: new Headers({ cookie: sessionCookie!.split(";")[0]! }) });
  expect(session?.user.email).toBe("preview-reader@example.com");

  const crossSite = restorePreviewRequest(new Request(`${sandbox}/api/auth/sign-in/email`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://other-preview.propello.space",
      "x-propello-preview-origin": preview,
    },
    body: JSON.stringify({ email: "preview-reader@example.com", password: "sample-password" }),
  }));
  const denied = await app.handler(crossSite);
  expect(denied.status).toBe(403);
  expect(await denied.json()).toMatchObject({ code: "INVALID_ORIGIN" });
});
