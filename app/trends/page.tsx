import Link from "next/link";
import { Badge } from "../_components/Badge";
import { Card } from "../_components/Card";
import { Container } from "../_components/Container";
import { SparkBars } from "../_components/SparkBars";
import { members, overallHeat, topics } from "../_data/mock";
import { formatNumberCompact } from "../_lib/format";

export default function TrendsPage() {
  const peak = Math.max(...overallHeat.map((p) => p.score), 0);
  const avg = Math.round(
    overallHeat.reduce((acc, p) => acc + p.score, 0) / overallHeat.length,
  );
  const last = overallHeat.at(-1)?.score ?? 0;

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-semibold tracking-tight sm:text-3xl">
              <span className="bg-gradient-to-r from-accent via-accent2 to-foreground bg-clip-text text-transparent">
                热度分析
              </span>
              <span className="ml-3 text-foreground/60">· Trends & Summary</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground/70">
              汇总近 7 日热度走势与话题分布，后续可替换为真实数据源（X / YouTube / Instagram）。
            </p>
          </div>
          <Badge>Mock</Badge>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <Card className="p-5">
              <h2 className="text-base font-semibold">整体热度（近 7 日）</h2>
              <div className="mt-4">
                <SparkBars points={overallHeat} />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-[14px] border border-border/70 bg-background/25 p-3">
                  <p className="text-xs text-foreground/60">当前</p>
                  <p className="mt-1 text-lg font-semibold">{last}</p>
                </div>
                <div className="rounded-[14px] border border-border/70 bg-background/25 p-3">
                  <p className="text-xs text-foreground/60">峰值</p>
                  <p className="mt-1 text-lg font-semibold">{peak}</p>
                </div>
                <div className="rounded-[14px] border border-border/70 bg-background/25 p-3">
                  <p className="text-xs text-foreground/60">均值</p>
                  <p className="mt-1 text-lg font-semibold">{avg}</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-foreground/55">
                分数为归一化指标（0-100），用于展示趋势结构。
              </p>
            </Card>
          </div>

          <div className="md:col-span-7">
            <Card className="p-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-base font-semibold">热议话题</h2>
                <div className="flex items-center gap-2">
                  <Badge>X</Badge>
                  <Badge>YouTube</Badge>
                  <Badge>Instagram</Badge>
                </div>
              </div>

              <div className="mt-4 divide-y divide-border/70">
                {topics.map((t) => (
                  <div key={t.label} className="flex items-center justify-between gap-4 py-3">
                    <p className="min-w-0 truncate text-sm">{t.label}</p>
                    <div className="flex items-center gap-3 text-xs text-foreground/60">
                      <span>{formatNumberCompact(t.mentions)}</span>
                      <span className="text-accent">+{t.changePct.toFixed(1)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-8">
          <Card className="p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold">成员热度入口</h2>
                <p className="mt-1 text-sm text-foreground/70">
                  按成员查看专属动态聚合与近 7 日走势。
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {members.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/members/${m.slug}`}
                    className="rounded-full border border-border bg-card/40 px-4 py-2 text-sm text-foreground/90 backdrop-blur transition hover:border-accent/50"
                  >
                    {m.stageName}
                  </Link>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}
