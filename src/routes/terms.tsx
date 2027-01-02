import { DocumentPage } from "@/components/document";
import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/data/site";
import { originOf, seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: ({ matches }) => seo({ title: "Terms of service", description: `The terms for using ${site.name}.`, path: "/terms", origin: originOf(matches) }),
  component: Terms,
});

// Review these terms for the app that will be published.
function Terms() {
  return (
    <DocumentPage title="Terms of service">
      <p>These terms apply when you create an account or use {site.name}.</p>
      <h2>Your account</h2>
      <p>Keep your password private. Use the app lawfully and only access notes that belong to you.</p>
      <h2>Your content</h2>
      <p>You retain ownership of what you write. You give us permission to store your notes and display them to you across devices.</p>
      <h2>Availability</h2>
      <p>We can’t guarantee uninterrupted access. Keep a separate copy of anything you can’t afford to lose.</p>
    </DocumentPage>
  );
}
