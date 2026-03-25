export type Platform = "X" | "YouTube" | "Instagram";

export type MemberSlug = "jisoo" | "jennie" | "rose" | "lisa";

export type Member = {
  slug: MemberSlug;
  stageName: string;
  cnName: string;
  roleHint: string;
  accent: "pink" | "pink2";
};

export type UpdateItem = {
  id: string;
  platform: Platform;
  title: string;
  summary: string;
  publishedAt: string;
  memberSlugs?: MemberSlug[];
};

export type Topic = {
  label: string;
  mentions: number;
  changePct: number;
};

export type HeatPoint = {
  date: string;
  score: number;
};

export const members: Member[] = [
  {
    slug: "jisoo",
    stageName: "JISOO",
    cnName: "金智秀",
    roleHint: "Vocal · Visual",
    accent: "pink2",
  },
  {
    slug: "jennie",
    stageName: "JENNIE",
    cnName: "金珍妮",
    roleHint: "Rapper · Vocal",
    accent: "pink",
  },
  {
    slug: "rose",
    stageName: "ROSÉ",
    cnName: "朴彩英",
    roleHint: "Main Vocal · Guitar",
    accent: "pink2",
  },
  {
    slug: "lisa",
    stageName: "LISA",
    cnName: "拉莉莎",
    roleHint: "Main Dancer · Rapper",
    accent: "pink",
  },
];

export const updates: UpdateItem[] = [
  {
    id: "x-1",
    platform: "X",
    title: "粉丝热议：今晚舞台造型会是什么风格？",
    summary: "关键词集中在造型、舞台编排与相机运镜，讨论热度快速上升。",
    publishedAt: "2026-03-25T12:10:00.000Z",
  },
  {
    id: "ig-1",
    platform: "Instagram",
    title: "成员更新：幕后花絮照片合集",
    summary: "多张近景+幕后视角，评论区主要在讨论妆造与配饰细节。",
    publishedAt: "2026-03-25T09:40:00.000Z",
    memberSlugs: ["jennie"],
  },
  {
    id: "yt-1",
    platform: "YouTube",
    title: "官方频道：练习室片段短视频",
    summary: "编舞亮点集中在副歌走位与队形变化，转发量增长明显。",
    publishedAt: "2026-03-24T15:30:00.000Z",
  },
  {
    id: "x-2",
    platform: "X",
    title: "话题聚合：#BLACKPINK 与 #JISOO 并列上升",
    summary: "主要由二创剪辑与现场路透引发二次扩散。",
    publishedAt: "2026-03-24T13:10:00.000Z",
    memberSlugs: ["jisoo"],
  },
  {
    id: "ig-2",
    platform: "Instagram",
    title: "成员更新：日常自拍 + 短文",
    summary: "粉丝互动集中在表情与配文，点赞增长曲线更平滑。",
    publishedAt: "2026-03-24T07:20:00.000Z",
    memberSlugs: ["rose"],
  },
];

export const topics: Topic[] = [
  { label: "#BLACKPINK", mentions: 18240, changePct: 12.4 },
  { label: "#JENNIE", mentions: 9650, changePct: 8.1 },
  { label: "#LISA", mentions: 9020, changePct: 6.7 },
  { label: "#JISOO", mentions: 8410, changePct: 9.3 },
  { label: "#ROSÉ", mentions: 7780, changePct: 5.2 },
];

export const overallHeat: HeatPoint[] = [
  { date: "03-19", score: 62 },
  { date: "03-20", score: 58 },
  { date: "03-21", score: 67 },
  { date: "03-22", score: 71 },
  { date: "03-23", score: 64 },
  { date: "03-24", score: 78 },
  { date: "03-25", score: 83 },
];

export const memberHeat: Record<MemberSlug, HeatPoint[]> = {
  jisoo: [
    { date: "03-19", score: 44 },
    { date: "03-20", score: 41 },
    { date: "03-21", score: 52 },
    { date: "03-22", score: 49 },
    { date: "03-23", score: 46 },
    { date: "03-24", score: 61 },
    { date: "03-25", score: 66 },
  ],
  jennie: [
    { date: "03-19", score: 56 },
    { date: "03-20", score: 52 },
    { date: "03-21", score: 59 },
    { date: "03-22", score: 63 },
    { date: "03-23", score: 60 },
    { date: "03-24", score: 69 },
    { date: "03-25", score: 74 },
  ],
  rose: [
    { date: "03-19", score: 42 },
    { date: "03-20", score: 40 },
    { date: "03-21", score: 45 },
    { date: "03-22", score: 48 },
    { date: "03-23", score: 46 },
    { date: "03-24", score: 54 },
    { date: "03-25", score: 58 },
  ],
  lisa: [
    { date: "03-19", score: 50 },
    { date: "03-20", score: 47 },
    { date: "03-21", score: 55 },
    { date: "03-22", score: 58 },
    { date: "03-23", score: 53 },
    { date: "03-24", score: 70 },
    { date: "03-25", score: 76 },
  ],
};
