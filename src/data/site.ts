/**
 * What the app says about itself: its name, what it's for, and who to write to. The home page, the
 * page titles, the sitemap and the Privacy and Terms pages read it. Replace the placeholders.
 */
export const site = {
  name: "My app",
  tagline: "A short line about what it does.",
  description: "One or two sentences on what this app is and who it's for. Search engines and social cards show this.",
  /** Where people write to (the Privacy and Terms pages show it). */
  contactEmail: "hello@example.com",
  /** The owner, for the Privacy and Terms pages. */
  owner: "The owner of this app",
};

/** Pages the sitemap lists (public ones only; the signed-in pages aren't). */
export const publicPages = ["/", "/privacy", "/terms"] as const;
