import { createServerFn } from "@tanstack/react-start";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { notes } from "@/db/schema";
import { currentUserId } from "@/lib/auth";

/**
 * The example the dashboard shows: server functions run in the Worker, next to the database. Each
 * person sees their own notes. The server checks the session before reading or writing.
 */
export const listNotes = createServerFn({ method: "GET" }).handler(async () => {
  const userId = await currentUserId();
  return db().select().from(notes).where(eq(notes.userId, userId)).orderBy(desc(notes.createdAt)).limit(50);
});

export const addNote = createServerFn({ method: "POST" })
  .validator(z.object({ title: z.string().trim().min(1).max(200), body: z.string().max(5000).default("") }))
  .handler(async ({ data }) => {
    const [note] = await db().insert(notes).values({ ...data, userId: await currentUserId() }).returning();
    return note!;
  });
