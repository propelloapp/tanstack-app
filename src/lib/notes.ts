import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { currentUserId } from "@/lib/auth";
import { readNotes, removeNote, writeNote } from "@/lib/note-store.server";

const id = z.number().int().positive();

export const listNotes = createServerFn({ method: "GET" })
  .validator(z.object({ before: id.optional() }))
  .handler(async ({ data }) => {
    const userId = await currentUserId();
    return readNotes(userId, data.before);
  });

export const saveNote = createServerFn({ method: "POST" })
  .validator(z.object({ id: id.optional(), title: z.string().trim().min(1).max(200), body: z.string().max(5000) }))
  .handler(async ({ data }) => {
    const userId = await currentUserId();
    return writeNote(userId, data);
  });

export const deleteNote = createServerFn({ method: "POST" })
  .validator(z.object({ id }))
  .handler(async ({ data }) => {
    const userId = await currentUserId();
    return removeNote(userId, data.id);
  });
