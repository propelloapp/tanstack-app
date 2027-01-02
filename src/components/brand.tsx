import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";

export function Wordmark() {
  return (
    <Link to="/" className="inline-flex w-fit items-center gap-2 font-display text-3xl leading-none font-extrabold tracking-[-.06em]">
      <img src="/favicon.svg" alt="" width={37} height={37} />
      {site.name}
    </Link>
  );
}

export function Notebook({ className }: { className: string }) {
  return <img className={`mix-blend-multiply ${className}`} src="/jotbook.webp" width={950} height={950} alt="" />;
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 pt-6 pb-16 text-[.825rem] text-muted-foreground sm:pb-14 sm:text-sm">
      <span>© {year} {site.name}</span>
      <nav aria-label="Legal" className="flex gap-5">
        <Link className="hover:underline" to="/privacy">Privacy</Link>
        <Link className="hover:underline" to="/terms">Terms</Link>
      </nav>
    </footer>
  );
}
