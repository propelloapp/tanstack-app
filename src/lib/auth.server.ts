import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { env } from "cloudflare:workers";
import { db } from "@/db";

export const auth = (origin: string) => betterAuth({
  baseURL: origin,
  secret: env.AUTH_SECRET,
  database: drizzleAdapter(db(), { provider: "sqlite" }),
  emailAndPassword: { enabled: true },
});
