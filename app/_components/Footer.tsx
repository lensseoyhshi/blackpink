import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-border/70 py-10">
      <Container>
        <div className="flex flex-col gap-2 text-sm text-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>BLACKPINK Hub · 面向粉丝的资讯看板</p>
          <p className="text-foreground/50">数据来源：X / YouTube / Instagram（当前为 Mock）</p>
        </div>
      </Container>
    </footer>
  );
}
