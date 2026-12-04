import { env } from "cloudflare:workers";
import { desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";
import { describe, expect, test } from "vitest";
import * as schema from "@/db/schema";

describe("the app's database", () => {
  test("has the tables migrations/ creates, and takes a row", async () => {
    const db = drizzle(env.DB, { schema });
    const [note] = await db.insert(schema.notes).values({ userId: "u1", title: "First" }).returning();
    expect(note).toMatchObject({ userId: "u1", title: "First", body: "" });
    await db.insert(schema.notes).values({ userId: "u2", title: "Someone else's" });
    expect((await db.select().from(schema.notes).where(eq(schema.notes.userId, "u1")).orderBy(desc(schema.notes.id))).map((n) => n.title)).toEqual(["First"]);
  });

  test("migrates the sign-in tables alongside notes", async () => {
    const tables = (await env.DB.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE '\\_%' ESCAPE '\\' AND name NOT LIKE 'sqlite_%' ORDER BY name").all<{ name: string }>()).results.map((t) => t.name);
    expect(tables).toEqual(expect.arrayContaining(["account", "notes", "session", "user", "verification"]));
  });
});
