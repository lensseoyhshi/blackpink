import { ReactNode } from "react";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "rounded-[var(--radius-card)] border border-border bg-[radial-gradient(1200px_600px_at_20%_-30%,color-mix(in_oklab,var(--bp-pink)_18%,transparent),transparent_55%),radial-gradient(1000px_500px_at_85%_-25%,color-mix(in_oklab,var(--bp-pink-2)_14%,transparent),transparent_55%),linear-gradient(180deg,color-mix(in_oklab,var(--bp-card-2)_70%,transparent),color-mix(in_oklab,var(--bp-card)_70%,transparent))] shadow-[var(--shadow-card)] backdrop-blur ring-1 ring-accent/10",
        className ?? "",
      ].join(" ")}
    >
      {children}
    </div>
  );
}
