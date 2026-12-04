import { expect, test } from "vitest";
import { auth } from "@/lib/auth.server";

test("creates an account and reads its session", async () => {
  const app = auth("https://app.example.com");
  const registered = await app.api.signUpEmail({
    body: { email: "reader@example.com", password: "sample-password", name: "Reader" },
    returnHeaders: true,
  });
  const cookie = registered.headers.get("set-cookie")?.split(";")[0];
  expect(cookie).toBeTruthy();
  const session = await app.api.getSession({ headers: new Headers({ cookie: cookie! }) });
  expect(session?.user.email).toBe("reader@example.com");
});
