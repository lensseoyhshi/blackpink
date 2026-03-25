import { NextResponse } from "next/server";
import { fetchXPostsByUsername } from "../../../../_lib/x";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ username: string }> },
) {
  const { username } = await params;
  try {
    const posts = await fetchXPostsByUsername({ username, limit: 12 });
    return NextResponse.json({ username, count: posts.length, posts });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json(
      {
        username,
        error: message,
        hint:
          "请在 .env.local 或 Vercel 环境变量中设置 X_BEARER_TOKEN（只读抓取只需要 Bearer Token）。",
      },
      { status: 500 },
    );
  }
}
