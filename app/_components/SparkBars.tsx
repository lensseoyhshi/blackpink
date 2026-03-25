import { HeatPoint } from "../_data/mock";

export function SparkBars({
  points,
  tone = "accent",
}: {
  points: HeatPoint[];
  tone?: "accent" | "accent2";
}) {
  const max = Math.max(...points.map((p) => p.score), 1);

  return (
    <div className="flex h-14 items-end gap-1">
      {points.map((p) => (
        <div
          key={p.date}
          title={`${p.date} · ${p.score}`}
          className={[
            "w-3 rounded-md",
            tone === "accent" ? "bg-accent/80" : "bg-accent2/80",
          ].join(" ")}
          style={{ height: `${Math.round((p.score / max) * 100)}%` }}
        />
      ))}
    </div>
  );
}
