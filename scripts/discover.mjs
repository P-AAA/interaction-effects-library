/**
 * 链接级发现脚本（交互设计案例库 · 二期 E 组）
 *
 * 只做链接级发现：从白名单开源来源抓「标题 + 链接 + 来源名」，写入
 * Supabase 的 discovery_queue 表（status 一律 pending，等站长在后台人工审核）。
 *
 * 绝不复制对方的演示代码和正文，只取标题和链接。
 *
 * 环境变量：
 *   SUPABASE_URL               Supabase 项目 URL（未配则退回 VITE_SUPABASE_URL）
 *   SUPABASE_SERVICE_ROLE_KEY  service_role key（只放 GitHub Secrets，绝不进前端）
 *
 * 退出码约定：任何情况下都不让工作流报错——未配 key、抓取失败、写入失败
 * 一律只打印日志并以 exit 0 退出。
 *
 * 运行：node scripts/discover.mjs
 * 定时：见 .github/workflows/discover.yml（每周一 + 手动触发）
 */

const SUPABASE_URL = (process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? '').trim();
const SERVICE_ROLE_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim();

/** 每个来源每轮最多写入的新链接数（去重后），避免队列一次膨胀。 */
const MAX_NEW_PER_SOURCE = 20;
/** 单次抓取超时。 */
const FETCH_TIMEOUT_MS = 20_000;

const USER_AGENT =
  'Mozilla/5.0 (compatible; interaction-effects-library-discovery/1.0; +https://github.com/)';

/** @typedef {{ title: string, url: string, source: string }} Candidate */

/**
 * 白名单来源。每个来源只声明：从哪里抓（listUrl）+ 如何从 HTML 里抽出
 * 「标题 + 链接」（extract）。新增来源时只改这张表，不动主流程。
 *
 * 挑选标准：公开可访问、内容以开源或可免费引用为主、静态 HTML 里能取到链接。
 */
const SOURCES = [
  {
    name: 'Uiverse',
    listUrl: 'https://uiverse.io/elements',
    note: '开源 UI 元素库，元素免费可商用',
    extract(html) {
      // 元素页形如 /buttons/<slug>、/loaders/<slug>；只认已知元素分类，
      // 排除 /blog、/docs 这类站内页面。标题取链接文字，取不到则用 slug 拼。
      const categories = [
        'buttons', 'checkboxes', 'loaders', 'cards', 'inputs', 'switches',
        'toggles', 'radio-buttons', 'forms', 'tooltips', 'patterns', 'menus',
        'tabs', 'sliders', 'selects', 'textareas', 'avatars', 'badges',
      ];
      const pattern = new RegExp(
        `<a[^>]+href="\\/(${categories.join('|')})\\/([a-z0-9-]+)"[^>]*>([\\s\\S]{0,120}?)<\\/a>`,
        'gi',
      );
      const found = new Map();
      for (const match of html.matchAll(pattern)) {
        const url = `https://uiverse.io/${match[1]}/${match[2]}`;
        const text = stripTags(match[3]).trim();
        const title = text || `Uiverse ${match[1]}: ${match[2]}`;
        if (!found.has(url)) found.set(url, title);
      }
      return [...found.entries()].map(([url, title]) => ({ title, url, source: 'Uiverse' }));
    },
  },
  {
    name: 'CSS Buttons',
    listUrl: 'https://cssbuttons.app/',
    note: '60+ 免费 CSS 按钮合集',
    extract(html) {
      // 首页静态 HTML 里含 /buttons/<数字> 链接；详情页没有单独的按钮名，
      // 标题用编号派生，不编造名字。
      const found = new Map();
      for (const match of html.matchAll(/href="\/buttons\/(\d+)"/g)) {
        const url = `https://cssbuttons.app/buttons/${match[1]}`;
        if (!found.has(url)) found.set(url, `CSS Button #${match[1]}`);
      }
      return [...found.entries()].map(([url, title]) => ({ title, url, source: 'CSS Buttons' }));
    },
  },
  {
    name: 'CSS Script',
    listUrl: 'https://www.cssscript.com/categories/animation/',
    note: '免费 JS/CSS 片段目录，取动画分类最新文章',
    extract(html) {
      // WordPress 文章列表：<h2 class="entry-title"><a href="文章链接">标题</a></h2>
      const pattern =
        /<h2 class="entry-title">\s*<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g;
      const found = new Map();
      for (const match of html.matchAll(pattern)) {
        const url = match[1].trim();
        const title = decodeHtmlEntities(match[2]).trim();
        if (url.startsWith('https://www.cssscript.com/') && title && !found.has(url)) {
          found.set(url, title);
        }
      }
      return [...found.entries()].map(([url, title]) => ({ title, url, source: 'CSS Script' }));
    },
  },
  {
    name: 'Hover.css',
    listUrl: 'https://ianlunn.github.io/Hover/',
    note: 'MIT（个人/开源）悬停效果库，整站演示在同一页，无分效果链接',
    extract(html) {
      // 全部效果都在同一个演示页上，没有逐效果的深链：只收这一条入口链接，
      // 并以页面含 hvr- 效果类名作为“确实是演示页”的校验。
      if (!html.includes('hvr-grow')) return [];
      return [
        {
          title: 'Hover.css — CSS 悬停效果合集',
          url: 'https://ianlunn.github.io/Hover/',
          source: 'Hover.css',
        },
      ];
    },
  },
];

/** 去掉 HTML 标签，只留文字。 */
function stripTags(fragment) {
  return fragment.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
}

/** 解码标题里常见的 HTML 实体（只处理标题，不碰正文）。 */
function decodeHtmlEntities(text) {
  return text
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8217;|&rsquo;/g, '’')
    .replace(/&#8220;|&ldquo;/g, '“')
    .replace(/&#8221;|&rdquo;/g, '”')
    .replace(/&#038;|&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

/** 抓一个来源的列表页，失败返回 null（调用方只记日志，不抛错）。 */
async function fetchListPage(source) {
  try {
    const res = await fetch(source.listUrl, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'text/html' },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) {
      console.warn(`[discover] ${source.name}: 抓取失败 HTTP ${res.status}，跳过`);
      return null;
    }
    return await res.text();
  } catch (error) {
    // 超时、DNS、Cloudflare 拦截（如 uiverse.io 会挡纯脚本请求）都到这里：
    // 只记日志，不让工作流报错。
    console.warn(`[discover] ${source.name}: 抓取异常（${error.message}），跳过`);
    return null;
  }
}

/** Supabase REST 调用：GET 已有 url 集合，用于去重。 */
async function fetchExistingUrls(baseUrl) {
  const res = await fetch(
    `${baseUrl}/rest/v1/discovery_queue?select=url&limit=5000`,
    {
      headers: {
        apikey: SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
      },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    },
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const rows = await res.json();
  return new Set(rows.map((row) => row.url));
}

/** Supabase REST 调用：批量写入新候选（status 固定 pending）。 */
async function insertCandidates(baseUrl, candidates) {
  const res = await fetch(`${baseUrl}/rest/v1/discovery_queue`, {
    method: 'POST',
    headers: {
      apikey: SERVICE_ROLE_KEY,
      Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(
      candidates.map((c) => ({ title: c.title, url: c.url, source: c.source, status: 'pending' })),
    ),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
}

async function main() {
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    console.log(
      '[discover] 未配置 SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY，跳过发现。' +
        '如需启用，在 GitHub 仓库 Secrets 里配好这两个值（见 SUPABASE_SETUP.md 第 6 节）。',
    );
    return;
  }
  const baseUrl = SUPABASE_URL.replace(/\/$/, '');

  let existingUrls;
  try {
    existingUrls = await fetchExistingUrls(baseUrl);
  } catch (error) {
    // 读不到已有数据就无法去重：宁可本轮不写，也不写重复。
    console.warn(`[discover] 读取已有链接失败（${error.message}），本轮跳过写入`);
    return;
  }

  let totalFound = 0;
  let totalInserted = 0;
  for (const source of SOURCES) {
    const html = await fetchListPage(source);
    if (html === null) continue;
    let candidates = [];
    try {
      candidates = source.extract(html);
    } catch (error) {
      console.warn(`[discover] ${source.name}: 解析失败（${error.message}），跳过`);
      continue;
    }
    totalFound += candidates.length;
    const fresh = candidates
      .filter((c) => c.title && c.url && !existingUrls.has(c.url))
      .slice(0, MAX_NEW_PER_SOURCE);
    if (fresh.length === 0) {
      console.log(`[discover] ${source.name}: 发现 ${candidates.length} 条，全部已存在，跳过`);
      continue;
    }
    try {
      await insertCandidates(baseUrl, fresh);
      for (const c of fresh) existingUrls.add(c.url);
      totalInserted += fresh.length;
      console.log(`[discover] ${source.name}: 发现 ${candidates.length} 条，写入 ${fresh.length} 条`);
    } catch (error) {
      console.warn(`[discover] ${source.name}: 写入失败（${error.message}），跳过`);
    }
  }
  console.log(`[discover] 完成：共发现 ${totalFound} 条，新写入 ${totalInserted} 条（status=pending，待人工审核）`);
}

// 顶层兜底：任何未预料的异常都只记日志，退出码保持 0，不刷红工作流。
main().catch((error) => {
  console.warn(`[discover] 未预料的异常：${error.message}，退出 0`);
});
