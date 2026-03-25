import { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-background/30 px-2.5 py-1 text-xs text-foreground/80">
      {children}
    </span>
  );
}
