import Link from "next/link";
import { Badge } from "./_components/Badge";
import { Card } from "./_components/Card";
import { Container } from "./_components/Container";
import { formatDateTime, formatNumberCompact } from "./_lib/format";
import { members, topics, updates } from "./_data/mock";
import { fetchXPostsByUsername } from "./_lib/x";

export default async function Home() {
  const xPrimaryUsername = process.env.X_PRIMARY_USERNAME ?? "NEWSJENNIE";
  let xItems: Array<{
    id: string;
    platform: "X";
    title: string;
    summary: string;
    publishedAt: string;
  }> = [];

  try {
    const posts = await fetchXPostsByUsername({
      username: xPrimaryUsername,
      limit: 5,
    });
    xItems = posts.map((p) => ({
      id: p.id,
      platform: "X",
      title: p.title,
      summary: p.summary,
      publishedAt: p.publishedAt,
    }));
  } catch {}

  const mergedUpdates = xItems.length > 0 ? [...xItems, ...updates] : updates;
  const latest = [...updates].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  );
  const mergedLatest = [...mergedUpdates].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  );
  const totalMentions = topics.reduce((acc, t) => acc + t.mentions, 0);

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            <span className="bg-gradient-to-r from-accent via-accent2 to-foreground bg-clip-text text-transparent">
              BLACKPINK 资讯看板
            </span>
            <span className="ml-3 text-accent">·</span>
            <span className="ml-3 text-foreground/70">快速了解最新与热议</span>
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-foreground/70">
            第一版采用 Mock 数据，结构已按 X / YouTube / Instagram 的信息流与热度分析规划，可在后续接入真实抓取或 API。
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-8">
            <Card className="p-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-base font-semibold">最新动态</h2>
                <div className="flex items-center gap-2">
                  <Badge>{xItems.length > 0 ? "X 已接入" : "Mock"}</Badge>
                  <Badge>X / YouTube / IG</Badge>
                </div>
              </div>

              <div className="mt-4 divide-y divide-border/70">
                {mergedLatest.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-foreground/60">
                          {item.platform}
                        </span>
                        {"memberSlugs" in item &&
                          item.memberSlugs?.map((s) => (
                          <Badge key={s}>{s.toUpperCase()}</Badge>
                        ))}
                      </div>
                      <p className="mt-1 truncate text-sm font-medium">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-foreground/70">
                        {item.summary}
                      </p>
                    </div>
                    <div className="shrink-0 text-xs text-foreground/55">
                      {formatDateTime(item.publishedAt)}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="md:col-span-4">
            <div className="grid gap-4">
              <Card className="p-5">
                <h2 className="text-base font-semibold">今日概览</h2>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-[14px] border border-border/70 bg-background/25 p-3">
                    <p className="text-xs text-foreground/60">热议话题</p>
                    <p className="mt-1 text-lg font-semibold">
                      {formatNumberCompact(topics.length)}
                    </p>
                  </div>
                  <div className="rounded-[14px] border border-border/70 bg-background/25 p-3">
                    <p className="text-xs text-foreground/60">总提及量</p>
                    <p className="mt-1 text-lg font-semibold">
                      {formatNumberCompact(totalMentions)}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-foreground/55">
                  统计口径：近 24h · Mock 数据
                </p>
              </Card>

              <Card className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-base font-semibold">大家在讨论</h2>
                  <Link
                    href="/trends"
                    className="text-xs text-accent hover:text-accent2"
                  >
                    查看热度 →
                  </Link>
                </div>
                <div className="mt-4 space-y-3">
                  {topics.slice(0, 5).map((t) => (
                    <div
                      key={t.label}
                      className="flex items-center justify-between gap-3"
                    >
                      <p className="min-w-0 truncate text-sm">{t.label}</p>
                      <div className="flex items-center gap-2 text-xs text-foreground/60">
                        <span>{formatNumberCompact(t.mentions)}</span>
                        <span className="text-accent">
                          +{t.changePct.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-base font-semibold">成员</h2>
            <Link href="/members" className="text-xs text-accent hover:text-accent2">
              查看全部 →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((m) => (
              <Link key={m.slug} href={`/members/${m.slug}`} className="block">
                <Card className="group p-5 transition hover:border-accent/50">
                  <div className="flex items-center gap-3">
                    <div
                      className={[
                        "h-10 w-10 rounded-2xl shadow-[0_10px_25px_rgba(255,79,216,0.16)]",
                        m.accent === "pink" ? "bg-accent" : "bg-accent2",
                      ].join(" ")}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {m.stageName}
                      </p>
                      <p className="truncate text-xs text-foreground/60">
                        {m.cnName} · {m.roleHint}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-foreground/55">
                    <span>进入详情</span>
                    <span className="text-accent group-hover:text-accent2">→</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
