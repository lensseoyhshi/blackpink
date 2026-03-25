import Link from "next/link";
import { Card } from "../_components/Card";
import { Container } from "../_components/Container";
import { members } from "../_data/mock";

export default function MembersPage() {
  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            <span className="bg-gradient-to-r from-accent via-accent2 to-foreground bg-clip-text text-transparent">
              成员
            </span>
            <span className="ml-3 text-foreground/60">· Team & Solo</span>
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-foreground/70">
            每位成员提供个人信息概要、最新动态聚合与热度总结模块（Mock 数据）。
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((m) => (
            <Link key={m.slug} href={`/members/${m.slug}`} className="block">
              <Card className="group p-5 transition hover:border-accent/50">
                <div className="flex items-center gap-3">
                  <div
                    className={[
                      "h-11 w-11 rounded-2xl shadow-[0_12px_26px_rgba(255,79,216,0.16)]",
                      m.accent === "pink" ? "bg-accent" : "bg-accent2",
                    ].join(" ")}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {m.stageName}
                    </p>
                    <p className="truncate text-xs text-foreground/60">
                      {m.cnName}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-foreground/70">{m.roleHint}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-foreground/55">
                  <span>查看详情</span>
                  <span className="text-accent group-hover:text-accent2">→</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
