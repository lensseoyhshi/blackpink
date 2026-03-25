import Link from "next/link";
import { Container } from "./Container";
import { ThemeToggle } from "./ThemeToggle";

function Brand() {
  return (
    <Link href="/" className="group inline-flex items-center gap-3">
      <span className="h-9 w-9 rounded-2xl bg-accent shadow-[0_10px_25px_rgba(255,79,216,0.25)]" />
      <span className="text-sm font-semibold tracking-[0.24em] text-foreground">
        BLACKPINK HUB
      </span>
    </Link>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-full border border-border bg-card/40 px-4 py-2 text-sm text-foreground/90 backdrop-blur transition hover:border-accent/50 hover:text-foreground"
    >
      {label}
    </Link>
  );
}

export function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/70 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Brand />
          <nav className="flex items-center gap-2">
            <NavLink href="/" label="看板" />
            <NavLink href="/members" label="成员" />
            <NavLink href="/trends" label="热度" />
            <ThemeToggle />
          </nav>
        </div>
      </Container>
    </header>
  );
}
