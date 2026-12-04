import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addNote, listNotes } from "@/lib/notes";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
});

// An example of the app's data flow: a server function reads and writes the `notes` table (src/db),
// TanStack Query keeps the page in step. Replace it with the app's own.
function Dashboard() {
  const qc = useQueryClient();
  const notes = useQuery({ queryKey: ["notes"], queryFn: () => listNotes() });
  const [title, setTitle] = useState("");
  const add = useMutation({
    mutationFn: () => addNote({ data: { title, body: "" } }),
    onSuccess: () => {
      setTitle("");
      void qc.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Notes</CardTitle>
          <CardDescription>An example of data kept in the app's database. Ask your AI tool to replace it with what your app needs.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form
            className="flex items-end gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (title.trim()) add.mutate();
            }}
          >
            <div className="grid flex-1 gap-2">
              <Label htmlFor="note-title">New note</Label>
              <Input id="note-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Something to remember" />
            </div>
            <Button type="submit" disabled={add.isPending || !title.trim()}>
              Add
            </Button>
          </form>
          {notes.data?.length ? (
            <ul className="divide-y rounded-md border">
              {notes.data.map((n) => (
                <li key={n.id} className="px-4 py-2 text-sm">
                  {n.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">{notes.isPending ? "Loading…" : "No notes yet."}</p>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
