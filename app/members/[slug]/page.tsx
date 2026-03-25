import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "../../_components/Badge";
import { Card } from "../../_components/Card";
import { Container } from "../../_components/Container";
import { SparkBars } from "../../_components/SparkBars";
import { memberHeat, members, updates } from "../../_data/mock";
import { formatDateTime } from "../../_lib/format";

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = members.find((m) => m.slug === slug);
  if (!member) notFound();

  const heat = memberHeat[member.slug];
  const peak = Math.max(...heat.map((p) => p.score), 0);
  const avg = Math.round(heat.reduce((acc, p) => acc + p.score, 0) / heat.length);

  const latest = [...updates]
    .filter((u) => u.memberSlugs?.includes(member.slug))
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <Link href="/members" className="text-xs text-foreground/60 hover:text-foreground">
              ← 返回成员列表
            </Link>
            <h1 className="mt-3 truncate text-3xl font-semibold tracking-tight">
              <span className="bg-gradient-to-r from-accent via-accent2 to-foreground bg-clip-text text-transparent">
                {member.stageName}
              </span>
              <span className="ml-3 text-foreground/60">{member.cnName}</span>
            </h1>
            <p className="mt-2 text-sm text-foreground/70">{member.roleHint}</p>
          </div>
          <Badge>Mock</Badge>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <Card className="p-5">
              <div className="flex items-center gap-3">
                <div
                  className={[
                    "h-12 w-12 rounded-2xl shadow-[0_14px_30px_rgba(255,79,216,0.16)]",
                    member.accent === "pink" ? "bg-accent" : "bg-accent2",
                  ].join(" ")}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{member.stageName}</p>
                  <p className="truncate text-xs text-foreground/60">{member.cnName}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-[14px] border border-border/70 bg-background/25 p-3">
                  <p className="text-xs text-foreground/60">近 7 日峰值</p>
                  <p className="mt-1 text-lg font-semibold">{peak}</p>
                </div>
                <div className="rounded-[14px] border border-border/70 bg-background/25 p-3">
                  <p className="text-xs text-foreground/60">近 7 日均值</p>
                  <p className="mt-1 text-lg font-semibold">{avg}</p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs text-foreground/60">热度走势（近 7 日）</p>
                <div className="mt-2">
                  <SparkBars points={heat} tone={member.accent === "pink" ? "accent" : "accent2"} />
                </div>
              </div>
            </Card>
          </div>

          <div className="md:col-span-8">
            <Card className="p-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-base font-semibold">最新动态（聚合）</h2>
                <div className="flex items-center gap-2">
                  <Badge>X</Badge>
                  <Badge>YouTube</Badge>
                  <Badge>Instagram</Badge>
                </div>
              </div>

              {latest.length === 0 ? (
                <p className="mt-4 text-sm text-foreground/70">
                  当前 mock 数据暂无该成员的专属动态，可在后续接入真实数据后自动填充。
                </p>
              ) : (
                <div className="mt-4 divide-y divide-border/70">
                  {latest.slice(0, 8).map((item) => (
                    <div key={item.id} className="py-4">
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-xs text-foreground/60">{item.platform}</p>
                        <p className="text-xs text-foreground/55">
                          {formatDateTime(item.publishedAt)}
                        </p>
                      </div>
                      <p className="mt-2 text-sm font-medium">{item.title}</p>
                      <p className="mt-1 text-sm text-foreground/70">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
