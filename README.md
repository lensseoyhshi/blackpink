## BLACKPINK Hub

面向粉丝群体的 BLACKPINK 资讯网站（第一版为 Mock 数据），用于快速了解：

- 最新动态：按 X / YouTube / Instagram 聚合展示
- 大家在讨论什么：话题提及量与变化
- 团队整体与成员：成员入口、成员详情、热度走势

技术栈：Next.js（App Router）+ TypeScript + Tailwind CSS，适合后续部署到 Vercel。

## Getting Started

安装依赖并启动本地开发服务器：

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Pages

- `/`：信息概要看板（最新动态、热议话题、成员入口）
- `/members`：成员列表
- `/members/[slug]`：成员详情（动态聚合 + 近 7 日热度趋势）
- `/trends`：整体热度与话题分布

## X API（开发中）

本项目已提供最小可用的 X 抓取模块与调试接口，但不会在仓库内存放任何密钥。

### 1) 配置环境变量

复制 `.env.example` 为 `.env.local`，并填入：

- `X_BEARER_TOKEN`：你的 X Bearer Token（只读抓取只需要它）
- `X_PRIMARY_USERNAME`：默认抓取的账号（例如 `NEWSJENNIE`）

### 2) 本地测试

启动开发服务器后，打开：

- `http://localhost:3000/api/x/user/NEWSJENNIE`

若返回 500 且提示缺少 `X_BEARER_TOKEN`，说明环境变量未生效或未重启开发服务器。

## Mock 数据

Mock 数据位于 `app/_data/mock.ts`，后续接入真实数据源（X / YouTube / Instagram）时建议：

- 将抓取/聚合逻辑放到 `app/api/*` 或独立服务中
- 保持页面只消费统一的聚合模型（如 UpdateItem / Topic / HeatPoint）

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
