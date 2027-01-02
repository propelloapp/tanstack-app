import { expect, test } from "vitest";
import { readNotes, removeNote, writeNote } from "@/lib/note-store.server";

test("only the owner can read, change or remove a note", async () => {
  const note = await writeNote("author", { title: "Groceries", body: "Milk" });
  expect((await readNotes("other")).items).toEqual([]);
  await expect(writeNote("other", { ...note, body: "Bread" })).rejects.toThrow("Note not found");
  await removeNote("other", note.id);
  expect((await readNotes("author")).items).toEqual([note]);
  await writeNote("author", { ...note, body: "Milk and bread" });
  expect((await readNotes("author")).items[0]?.body).toBe("Milk and bread");
  await removeNote("author", note.id);
  expect((await readNotes("author")).items).toEqual([]);
});
