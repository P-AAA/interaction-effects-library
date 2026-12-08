# Supabase 接入步骤（交互设计案例库 · 二期）

> 本文档只覆盖数据库与客户端的接入。投稿、收藏、计数等前端功能由其它组按
> `src/lib/supabase.ts` 导出的接口实现。
>
> 注意：截至本文档编写时，SQL 未在真实 Supabase 项目上执行验证（没有用户
> 的 Supabase 账号）。按下面步骤操作后如遇报错，把报错原文发回给开发组。

## 1. 创建免费 Supabase 项目

1. 打开 <https://supabase.com>，登录后点 **New project**。
2. 选一个 Organization（没有就新建一个），填项目名（如 `interaction-effects-library`）。
3. 设一个数据库密码（Database Password），记好；选离用户近的 Region（建议 `Northeast Asia (Tokyo)` 或 `Southeast Asia (Singapore)`）。
4. 点 **Create new project**，等 1–2 分钟初始化完成。

免费档（Free Plan）包含：500MB 数据库、每月 5 万次月活用户、无限 API 请求
（有速率限制），本项目够用。

## 2. 执行建表 SQL

1. 左侧菜单进 **SQL Editor** → **New query**。
2. 打开本项目 `supabase/schema.sql`，把全部内容粘贴进去。
3. 点 **Run**（或按 Ctrl/Cmd + Enter）。
4. 成功后左侧 **Table Editor** 应出现 4 张表：`submissions`、`effect_stats`、
   `favorites`、`discovery_queue`；再进 **Database → Functions** 确认 5 个函数：
   `increment_view`、`increment_click`、`increment_stat`、`toggle_favorite`、
   `report_submission`。

建表内容说明：

| 表 | 用途 |
| --- | --- |
| `submissions` | 用户投稿的效果；校验通过即自动发布（`status='published'`），被举报后改回 `pending` |
| `effect_stats` | 每个效果的浏览量 / 点击量 / 收藏数（只能走 RPC 改数） |
| `favorites` | 收藏关系，主键 `(effect_id, client_id)` |
| `discovery_queue` | 自动发现的外部链接，先入队、人工审核后才入库 |

RLS 规则：所有表 anon 可读；`submissions` 允许 anon 插入（`status` 只能是
`pending` 或 `published`，`rejected` 只能由站长在后台改）；举报只走
`report_submission` RPC，不给 anon 直接 update 权限；
`favorites` 允许 anon 增删；`effect_stats` 不允许 anon 直接写，只能走 RPC。

## 3. 复制 URL 和 anon key

1. 左侧菜单进 **Settings → API**。
2. 复制 **Project URL** → 填 `VITE_SUPABASE_URL`。
3. 复制 **anon `public`** key → 填 `VITE_SUPABASE_ANON_KEY`。

> 只用 `anon public` key，不要用 `service_role` key。service_role 绕过 RLS，
> 绝不能放进前端代码或提交到仓库。

## 4. 本地配置并验证

1. 在项目根目录新建 `.env`（参考 `.env.example`）：

   ```env
   VITE_SUPABASE_URL=https://你的项目ID.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```

2. 运行：

   ```bash
   npm install
   npm run dev
   ```

3. 打开浏览器控制台，确认无报错；未配置 `.env` 时网站也应正常打开
   （计数、收藏、投稿等后端功能静默降级，不崩溃）。

## 5. 部署：GitHub Pages 的环境变量

GitHub Pages 是纯静态托管，`.env` 不会随仓库发布。部署工作流
（`.github/workflows/deploy.yml`）需要在构建步骤注入变量：

```yaml
- run: npm run build
  env:
    VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
    VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
```

仓库设置路径：GitHub 仓库 → **Settings → Secrets and variables → Actions →
New repository secret**，分别添加 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`。

## 6. 发现功能用的 service_role key（GitHub Secrets）

自动发现（链接级爬取）由 GitHub Action 定时运行，写入 `discovery_queue`。
因为发现脚本要绕过 RLS 写入，它需要 **service_role key**，只能放在
GitHub Secrets 里，绝不能出现在代码、`.env` 或前端 bundle 中：

1. Supabase 控制台 → **Settings → API** → 复制 **`service_role` `secret`** key。
2. GitHub 仓库 → **Settings → Secrets and variables → Actions → New repository secret**，
   Name 填 `SUPABASE_SERVICE_ROLE_KEY`，Value 粘贴该 key。
3. 发现脚本从 `process.env.SUPABASE_SERVICE_ROLE_KEY` 和 `process.env.SUPABASE_URL`
   读取，创建带 service_role 的客户端（SUPABASE_URL 未配时会回退读 VITE_SUPABASE_URL）。

> 安全提醒：service_role key 一旦泄露，任何人都能绕过 RLS 读写全部数据。
> 泄露后立即在 Supabase 控制台 **Settings → API → Reset service_role key**
> 轮换，并同步更新 GitHub Secret。

## 7. 审核：发现的链接和被举报的投稿

v1 不做单独的管理页，站长直接在 Supabase 后台改 `status` 即可：

1. 左侧菜单进 **Table Editor** → 打开 `discovery_queue` 表（自动发现的
   外部链接）或 `submissions` 表（用户投稿）。
2. 找到要处理的那一行，把 `status` 字段改成：
   - `approved`：通过，首页「发现」区（discovery_queue）会展示它；
     `submissions` 表没有 `approved` 状态，已发布投稿用的是 `published`，
     被举报的会回到 `pending`，核实无问题后改回 `published` 即可重新展示；
   - `rejected`：拒绝，不展示；被举报的投稿核实有问题时也改成这个值。
3. 点保存即可生效，无需重新部署。

注意：`discovery_queue` 里的链接只是标题 + 外链，批准前建议点开看一眼，
确认对方页面确实是免费/开源的效果、且链接有效。

## 常见问题

- **SQL 执行报错 `relation already exists`**：表已建过，`schema.sql` 用了
  `create table if not exists`，可直接重新执行；函数和策略用的是
  `create or replace` / 重新建表时才需要先删旧策略。
- **前端报 `supabase is null`**：`.env` 未建或变量名写错；检查变量名是
  `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`（Vite 只暴露 `VITE_` 前缀），
  改完 `.env` 要重启 `npm run dev`。
- **计数不涨 / 收藏失败**：先确认 SQL 已执行、函数存在；再在 Supabase
  **Authentication → Policies** 里确认 RLS 策略已建。
