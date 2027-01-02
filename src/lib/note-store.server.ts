import { and, desc, eq, lt } from "drizzle-orm";
import { db } from "@/db";
import { notes, type Note } from "@/db/schema";

const owned = (userId: string, id: number) => and(eq(notes.userId, userId), eq(notes.id, id));

export async function readNotes(userId: string, before?: number) {
  const rows = await db().select().from(notes)
    .where(and(eq(notes.userId, userId), before ? lt(notes.id, before) : undefined))
    .orderBy(desc(notes.id)).limit(51);
  return { items: rows.slice(0, 50), next: rows.length > 50 ? rows[49]?.id : undefined };
}

export async function writeNote(userId: string, data: Pick<Note, "title" | "body"> & { id?: number }) {
  const { id, title, body } = data;
  const [row] = id === undefined
    ? await db().insert(notes).values({ userId, title, body }).returning()
    : await db().update(notes).set({ title, body }).where(owned(userId, id)).returning();
  if (!row) throw new Error("Note not found.");
  return row;
}

export async function removeNote(userId: string, id: number) {
  await db().delete(notes).where(owned(userId, id));
}
