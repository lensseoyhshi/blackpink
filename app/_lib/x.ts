import "server-only";

export type XPublicMetrics = {
  like_count?: number;
  reply_count?: number;
  repost_count?: number;
  quote_count?: number;
  impression_count?: number;
};

export type XNormalizedPost = {
  id: string;
  platform: "X";
  url: string;
  publishedAt: string;
  text: string;
  title: string;
  summary: string;
  metrics?: XPublicMetrics;
};

type XUserByUsernameResponse = {
  data?: { id: string; username: string; name: string };
  errors?: Array<{ message: string }>;
};

type XTweetsResponse = {
  data?: Array<{
    id: string;
    text: string;
    created_at?: string;
    public_metrics?: XPublicMetrics;
  }>;
  errors?: Array<{ message: string }>;
};

function getXBearerToken() {
  const t = process.env.X_BEARER_TOKEN;
  if (!t) throw new Error("Missing env: X_BEARER_TOKEN");
  return t;
}

function toTitle(text: string) {
  const t = text.replace(/\s+/g, " ").trim();
  if (!t) return "（无文本）";
  return t.length > 44 ? `${t.slice(0, 44)}…` : t;
}

export async function fetchXPostsByUsername({
  username,
  limit = 10,
}: {
  username: string;
  limit?: number;
}): Promise<XNormalizedPost[]> {
  const bearer = getXBearerToken();
  const baseUrl = "https://api.x.com/2";

  const userRes = await fetch(
    `${baseUrl}/users/by/username/${encodeURIComponent(username)}`,
    {
      headers: {
        Authorization: `Bearer ${bearer}`,
      },
      next: { revalidate: 60 },
    },
  );

  const userJson = (await userRes.json()) as XUserByUsernameResponse;
  if (!userRes.ok || !userJson.data?.id) {
    const msg =
      userJson.errors?.[0]?.message ??
      `X user lookup failed (${userRes.status})`;
    throw new Error(msg);
  }

  const tweetsRes = await fetch(
    `${baseUrl}/users/${userJson.data.id}/tweets?max_results=${Math.min(
      Math.max(limit, 5),
      100,
    )}&tweet.fields=created_at,public_metrics`,
    {
      headers: {
        Authorization: `Bearer ${bearer}`,
      },
      next: { revalidate: 60 },
    },
  );

  const tweetsJson = (await tweetsRes.json()) as XTweetsResponse;
  if (!tweetsRes.ok) {
    const msg =
      tweetsJson.errors?.[0]?.message ??
      `X tweets fetch failed (${tweetsRes.status})`;
    throw new Error(msg);
  }

  return (tweetsJson.data ?? []).map((t) => {
    const publishedAt = t.created_at ?? new Date().toISOString();
    const url = `https://x.com/${encodeURIComponent(username)}/status/${t.id}`;
    const text = t.text ?? "";
    return {
      id: `x-${t.id}`,
      platform: "X",
      url,
      publishedAt,
      text,
      title: toTitle(text),
      summary: text,
      metrics: t.public_metrics,
    };
  });
}
