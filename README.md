# 交互设计案例库 · Interaction Effects Library

收集、浏览、复制高级交互效果的单页应用。每个效果都有真实可运行的交互演示，
不是截图：点击、悬停、拖拽都会产生对应反馈。

线上站点：https://p-aaa.github.io/interaction-effects-library/ 。效果总数 = 静态 400 条（8 类 × 50）+ 已发布投稿合并，2026-12-12 线上显示共 560 个；实际总数以站点显示为准。

## 技术栈

- React 18 + Vite 5 + TypeScript
- Tailwind CSS 3
- react-router-dom 6（HashRouter，静态托管无需服务端重写规则）
- @radix-ui/react-collapsible（折叠面板，无样式原语）
- framer-motion（弹簧物理：按压回弹、弹性开关、抽屉拖拽吸附）
- @supabase/supabase-js（可选：云端统计、收藏、投稿；未配环境变量时自动降级为仅本地行为）

## 启动

```bash
npm install
npm run dev      # 开发服务器，默认 http://localhost:5173
npm run build    # 类型检查 + 生产构建，产物在 dist/
npm run preview  # 本地预览生产构建
```

## 目录结构

```
interaction-effects-library/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── supabase/
│   └── schema.sql               # Supabase 建表 + RLS + RPC（见 SUPABASE_SETUP.md）
├── scripts/
│   ├── add-added-at.mjs         # 一次性脚本：给 400 条静态效果注入 addedAt/source
│   └── discover.mjs             # 链接级发现脚本（每周 GitHub Action 运行）
├── .env.example                 # Supabase 配置模板（VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY）
├── SUPABASE_SETUP.md            # Supabase 接入中文步骤
└── src/
    ├── main.tsx                 # 入口：HashRouter
    ├── App.tsx                  # 顶栏导航 + 路由表
    ├── index.css                # Tailwind + Radix 折叠动画
    ├── types.ts                 # Effect 数据模型
    ├── lib/
    │   ├── supabase.ts          # Supabase 客户端（未配时为 null，全站降级）
    │   ├── stats.ts             # 浏览/点击/收藏数据层（本地 + RPC）
    │   ├── sort.ts              # 五种排序（热度/收藏/浏览/点击/最新）
    │   ├── validation.ts        # 投稿校验 + 一级×二级对照表
    │   └── useEffects.ts        # 合并数据：静态 400 条 + 已发布投稿
    ├── data/
    │   ├── effects.ts           # 效果总表：首轮 5 条内联 + 8 个分类数组拼合，共 400 条
    │   ├── effects-buttons.ts   # 按钮与触发器（文件内 49 条 + 内联 1 条 = 50）
    │   ├── effects-switches.ts  # 开关与选择器（文件内 49 条 + 内联 1 条 = 50）
    │   ├── effects-cards.ts     # 卡片与容器（50 条）
    │   ├── effects-navigation.ts # 导航与标签（文件内 48 条 + 内联 2 条 = 50）
    │   ├── effects-forms.ts     # 输入与表单（50 条）
    │   ├── effects-overlays.ts  # 覆盖层（文件内 49 条 + 内联 1 条 = 50）
    │   ├── effects-feedback.ts  # 加载与反馈（50 条）
    │   └── effects-gestures.ts  # 手势与拖拽（50 条）
    ├── demos/                   # 演示组件，按一级分类分目录，共 400 个
    │   ├── buttons/             # 50 个
    │   ├── switches/            # 50 个
    │   ├── cards/               # 50 个
    │   ├── navigation/          # 50 个
    │   ├── forms/               # 50 个
    │   ├── overlays/            # 50 个
    │   ├── feedback/            # 50 个
    │   └── gestures/            # 50 个
    ├── components/
    │   ├── EffectCard.tsx       # 首页卡片：微型演示区 + 名称 + 分类标签 + 日期/统计/收藏
    │   ├── EffectDetail.tsx     # 详情：放大演示 + Radix 折叠面板 + 复制 + 代码高亮 + 统计
    │   ├── EffectStats.tsx      # 统计行 / 收藏星星按钮 / 举报按钮
    │   ├── SandboxDemo.tsx      # 用户投稿演示：沙箱 iframe（仅 allow-scripts）
    │   ├── SortControl.tsx      # 排序切换（热度/收藏/浏览/点击/最新）
    │   └── DiscoverySection.tsx # 首页「发现」区：已批准的站外链接
    └── pages/
        ├── HomePage.tsx         # 首页：分类筛选 + 二级多选 + 排序 + 发现区 + 响应式网格
        ├── CategoryPage.tsx     # /category/:componentCategory[/:interactionType]（带排序）
        ├── EffectPage.tsx       # /effect/:id
        ├── FavoritesPage.tsx    # /favorites：我的收藏
        └── SubmitPage.tsx       # /submit：投稿页（校验 + 自动发布）
```

## 路由

| 路由 | 页面 |
| --- | --- |
| `/` | 首页：平铺全部效果 |
| `/category/:componentCategory` | 一级分类页 |
| `/category/:componentCategory/:interactionType` | 二级分类页 |
| `/effect/:id` | 效果详情页 |
| `/favorites` | 我的收藏（本浏览器收藏的效果） |
| `/submit` | 投稿效果（校验通过后自动发布） |

## 如何复制单个效果到自己的项目

### 方式 A：直接拿独立代码（最快）

打开效果详情页 → 折叠面板「代码」→ 点「复制」，粘贴保存为 `.html`，
用浏览器直接打开就能跑，不依赖本站任何内部函数。

### 方式 B：拿 React 演示组件

1. 复制 `src/demos/<分类>/<组件>.tsx` 到你的项目；
2. 装依赖：`npm i framer-motion`（只有用到弹簧物理的 demo 需要）；
3. 在 `src/data/effects.ts` 里按相同结构加一条数据（见下节）。

## 如何新增一个效果

1. 在 `src/demos/<一级分类>/` 下新建演示组件（默认导出，内部自包含状态）；
2. 在 `src/data/effects-<分类代号>.ts` 对应分类数组里追加一条，字段缺一不可：
   `id`、`componentCategory`、`interactionType`、`titleZh`、`titleEn`、
   `description`、`demoComponent`、`promptZh`、`promptEn`、`codeSnippet`、`sourceUrl`、
   `addedAt`（添加日期，如 '2026-12-08'）、`source`（'official'）；
3. `codeSnippet` 写成可独立运行的单文件 HTML（不要引用本站内部函数）；
4. 提示词按规范写：触发条件 → 物理行为 → 数值/曲线/时长，中英文语义对齐；
5. `npm run build` 通过即可，首页、分类页、详情页自动出现。

## 已交付静态效果（共 400 个，每类 50 个；不含已发布投稿）

| 一级分类 | 数量 | 代表效果 |
| --- | --- | --- |
| 按钮与触发器 | 50 | 按压回弹、渐变流动、滑动填充、果冻按钮、发送飞行动画、滑动解锁 |
| 开关与选择器 | 50 | 弹性开关、价格区间滑块、亮度调节滑块、滑动确认、主题切换器、日夜切换 |
| 卡片与容器 | 50 | 卡片堆叠、悬停浮起、图片缩放、定价切换、卡片轮播、卡片收藏切换 |
| 导航与标签 | 50 | 液态玻璃 Dock、灵动岛形变、底部标签栏、侧边导航展开、分页器、悬浮导航球 |
| 输入与表单 | 50 | 文件上传卡、下拉选择框、日期范围选择、密码强度条、自动完成输入、滑块验证码 |
| 覆盖层 | 50 | 底部抽屉半屏停留、居中缩放弹窗、视频灯箱、右侧抽屉、登录弹窗、引导蒙层 |
| 加载与反馈 | 50 | 进度挤压、成功/错误/警告提示条、加载波浪条、倒计时圆环、骨架卡片、彩带爆发 |
| 手势与拖拽 | 50 | 手势堆叠、左滑归档、右滑收藏、双指缩放图片、拖拽上传区、长按拖拽排序 |

二级分类分布：状态切换 123、拖拽/滑动 83、展开/折叠 60、悬停过渡 45、按压/点击反馈 40、物理回弹/惯性 20、形变/变形 17、粒子/特效 12。

说明：3 个描边类演示（勾选描边按钮、勾选描边复选框、成功勾选动画）用 CSS `stroke-dashoffset` 实现描画，因当前 framer-motion 版本类型不支持 `motion.path` 的 `pathLength` 动画，视觉行为相同。

## 二期功能（云端统计、收藏、排行、投稿、发现）

前端仍是纯静态站（可放 GitHub Pages），云端能力由免费 Supabase 提供
（Postgres + REST）。配置见 `SUPABASE_SETUP.md`；**未配置 Supabase 时网站照常
打开**，计数、收藏、投稿走本地降级（仅本浏览器可见），不白屏、不报错。

### 统计与收藏

- 每个效果卡片与详情页显示添加日期（`addedAt`）、浏览数、点击数、收藏数；
  用户投稿的效果带「用户投稿」徽标。
- 点星星收藏进「我的收藏」（`/favorites`，存在本浏览器 localStorage）；
  收藏数是所有人的收藏总数（配 Supabase 后）。
- 浏览：详情页打开记一次，每浏览器每天每效果只记一次；点击：演示区交互记一次，
  每会话每效果最多一次。未配 Supabase 时只记本地。
- 计数只能走 RPC 改数（`increment_view` / `increment_click` /
  `increment_stat` / `toggle_favorite`），`effect_stats` 表不允许前端直接写。

### 排行

首页和每个分类页都有排序切换（默认热度）：热度（收藏×5 + 点击×2 + 浏览×1）、
收藏最多、浏览最多、点击最多、最新（按添加日期倒序）。

### 投稿与校验

- 投稿页 `/submit`：中英文标题、描述、一级下拉、二级下拉（随一级联动，只显示
  对照表允许的项）、中英文提示词、代码框、来源链接（可选）、禁止商用知情勾选框。
- 校验规则（`src/lib/validation.ts`）：一级/二级必须在 8 类之内，且组合必须在
  一级×二级对照表里，否则报错“该组合不符合分类逻辑”；标题、描述、提示词、代码
  均必填，代码至少 200 字符且含真实标签；中英文提示词都要包含数字 + 时间单位
  （ms、s、毫秒、秒）或曲线关键词（cubic-bezier、spring、stiffness、damping、弹簧），
  否则报错“提示词需写清数值/曲线/时长”；来源链接如填须以 http(s) 开头。
- **取舍：校验通过即自动发布**（`status` 直接写 `published`，不设人工审核），
  投稿的演示用提交的独立 HTML 在沙箱 iframe（仅 `allow-scripts`）里运行；
  卡片上有举报按钮，举报后该条 `status` 改回 `pending` 待站长处理
  （见 `SUPABASE_SETUP.md` 第 7 节）。

### 站外发现（链接级，二期）

每周一 GitHub Action 自动运行 `scripts/discover.mjs`，从白名单开源来源
（Uiverse、CSS Buttons、CSS Script 动画分类、Hover.css）只取标题和链接，
写入 Supabase 的 `discovery_queue` 表，`status` 一律为 `pending`。

- 只做链接级发现：不复制对方的演示代码和正文，只记录标题 + 链接 + 来源名；
- 发现的链接不会自动出现在网站上，必须由站长在 Supabase 后台把 `status`
  改成 `approved`，首页「发现」区才会展示；
- 同一链接已存在就跳过，不重复入队；来源抓不到（如对方挡脚本请求，Uiverse
  会用 Cloudflare 拦截纯脚本请求）时只记日志，不影响网站和工作流；
- 未配置 Supabase 时「发现」区自动隐藏，网站其它功能不受影响。

配置见 `SUPABASE_SETUP.md` 第 6 节（service_role key 只放 GitHub Secrets）。

### 禁止商用声明

页脚固定文案：“本站仅供学习交流与收藏，禁止商用；效果版权归原作者所有，如有侵权请联系下架。”投稿时须勾选“我确认仅供学习收藏、不作商用，且提交内容为原创或已获授权”，否则不能提交。
