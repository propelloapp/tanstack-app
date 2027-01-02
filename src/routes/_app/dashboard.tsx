import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2 } from "lucide-react";
import { Dialog } from "radix-ui";
import { useState } from "react";
import { Notebook } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Note } from "@/db/schema";
import { deleteNote, listNotes, saveNote } from "@/lib/notes";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => seo({ title: "My notes", noindex: true }),
  component: Dashboard,
});

function Dashboard() {
  const { user } = Route.useRouteContext();
  const notes = useInfiniteQuery({
    queryKey: ["notes", user.id],
    initialPageParam: undefined as number | undefined,
    queryFn: ({ pageParam }) => listNotes({ data: { before: pageParam } }),
    getNextPageParam: (page) => page.next,
  });
  const items = notes.data?.pages.flatMap((page) => page.items);
  const [editing, setEditing] = useState<Note | "new" | null>(null);

  return (
    <main id="main" className="flex-1 py-12 sm:py-18">
      <div className="mb-9 flex items-center justify-between gap-2">
        <h1 className="heading">My notes</h1>
        <Button className="h-11" onClick={() => setEditing("new")}><Plus />New note</Button>
      </div>
      {notes.isPending && <p role="status">Loading notes…</p>}
      {items?.length === 0 && (
        <div className="flex flex-col items-center px-5 py-10 text-center">
          <Notebook className="mb-7 size-40" />
          <h2 className="font-display text-3xl font-semibold tracking-tight">Your first note</h2>
          <p className="mt-2 text-muted-foreground">Start with a thought, a list or a reminder.</p>
          <button className="link mt-6 py-2" onClick={() => setEditing("new")}>Write a note</button>
        </div>
      )}
      {items && items.length > 0 && (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((note) => (
            <li key={note.id} className="min-w-0">
              <button className="flex h-full min-h-52 w-full flex-col items-start rounded-xl border bg-card p-6 text-left wrap-anywhere transition-colors hover:border-foreground hover:bg-[#fff9d6]"
                onClick={() => setEditing(note)}>
                <span className="line-clamp-2 text-xl font-semibold tracking-tight">{note.title}</span>
                <span className="mt-2 mb-6 line-clamp-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">{note.body}</span>
                <time className="mt-auto text-xs text-muted-foreground" dateTime={note.createdAt.toISOString()}>
                  {note.createdAt.toLocaleDateString("en", { dateStyle: "medium" })}
                </time>
              </button>
            </li>
          ))}
        </ul>
      )}
      {notes.isError ? (
        <p role="alert" className="mt-6">Couldn’t load notes. <button className="link" onClick={() => void (notes.isFetchNextPageError ? notes.fetchNextPage() : notes.refetch())}>Try again</button></p>
      ) : notes.hasNextPage && (
        <Button variant="outline" className="mt-6" disabled={notes.isFetching} onClick={() => void notes.fetchNextPage()}>Load more</Button>
      )}
      {editing && <NoteEditor note={editing === "new" ? undefined : editing} close={() => setEditing(null)} />}
    </main>
  );
}

function NoteEditor({ note, close }: { note?: Note; close: () => void }) {
  const qc = useQueryClient();
  const [title, setTitle] = useState(note?.title ?? "");
  const [body, setBody] = useState(note?.body ?? "");
  const [confirm, setConfirm] = useState(false);
  const mutation = useMutation({
    mutationFn: async (action: "save" | "delete") => {
      if (action === "delete" && note) await deleteNote({ data: { id: note.id } });
      else await saveNote({ data: { id: note?.id, title, body } });
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["notes"] });
      close();
    },
  });
  const busy = mutation.isPending;
  return (
    <Dialog.Root open onOpenChange={(open) => { if (!open && !busy) close(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-foreground/45" />
        <Dialog.Content aria-describedby={undefined} onPointerDownOutside={(e) => e.preventDefault()}
          className="fixed top-1/2 left-1/2 max-h-[92svh] w-[92%] max-w-xl -translate-1/2 overflow-y-auto rounded-2xl bg-background p-6 shadow-xl sm:p-9">
          <Dialog.Title className="mb-6 font-display text-3xl font-semibold tracking-tight">
            {confirm ? "Delete this note?" : note ? "Edit note" : "New note"}
          </Dialog.Title>
          {confirm ? (
            <>
              <p className="wrap-anywhere">“{note?.title}” will be permanently deleted.</p>
              <div className="mt-7 flex justify-end gap-3">
                <Button variant="outline" disabled={busy} onClick={() => setConfirm(false)}>Keep note</Button>
                <Button variant="destructive" disabled={busy} onClick={() => mutation.mutate("delete")}>Delete note</Button>
              </div>
            </>
          ) : (
            <form className="grid gap-5" onSubmit={(event) => {
              event.preventDefault();
              if (title.trim() && !busy) mutation.mutate("save");
            }}>
              <div className="grid gap-2">
                <Label htmlFor="note-title">Title</Label>
                <Input id="note-title" required autoFocus={!note} placeholder="Give it a short title" maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="note-body">Note</Label>
                <textarea id="note-body" className="min-h-40 rounded-lg border border-input bg-card p-3" placeholder="Write a thought, list, or reminder…" maxLength={5000}
                  value={body} onChange={(e) => setBody(e.target.value)} />
              </div>
              <div className="flex flex-wrap justify-end gap-2">
                {note && <Button type="button" variant="ghost" className="mr-auto text-destructive" aria-label="Delete note" disabled={busy}
                  onClick={() => setConfirm(true)}><Trash2 /></Button>}
                <Button type="button" variant="outline" disabled={busy} onClick={close}>Cancel</Button>
                <Button type="submit" disabled={busy || !title.trim()}>{busy ? "Saving…" : "Save note"}</Button>
              </div>
            </form>
          )}
          {mutation.isError && <p className="mt-4 text-destructive" role="alert">Couldn’t update your notes. Please try again.</p>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
