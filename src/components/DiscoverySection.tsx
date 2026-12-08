import { useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

/** discovery_queue 里一条已通过审核的外部链接。 */
interface DiscoveryLink {
  id: string;
  title: string;
  url: string;
  source: string;
}

/**
 * 只用到 supabase-js 客户端最小的查询形状（from/select/eq/order/limit），
 * 不直接依赖它的包类型：src/lib/supabase 由 A 组在写，导出约定只有
 * `supabase`（client 或 null）和 `isSupabaseConfigured`（boolean）。
 */
interface DiscoveryQuery {
  select: (columns: string) => DiscoveryQuery;
  eq: (column: string, value: string) => DiscoveryQuery;
  order: (column: string, options: { ascending: boolean }) => DiscoveryQuery;
  limit: (count: number) => PromiseLike<{ data: unknown; error: unknown }>;
}

function isDiscoveryLink(value: unknown): value is DiscoveryLink {
  if (typeof value !== 'object' || value === null) return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.id === 'string' &&
    typeof row.title === 'string' &&
    typeof row.url === 'string' &&
    typeof row.source === 'string'
  );
}

/**
 * 首页「发现」区：展示 discovery_queue 里 status=approved 的外部链接
 *（标题 + 来源名 + 外链跳转，新窗口打开）。
 *
 * - pending / rejected 的不展示，只等站长在 Supabase 后台改 status 批准；
 * - 未配 Supabase 时整个区返回 null（隐藏），网站其它功能不受影响；
 * - 还没有通过审核的链接时也隐藏，不留空标题。
 *
 * 挂载方式（由协调员在 HomePage 里加一行）：
 *   import DiscoverySection from '../components/DiscoverySection';
 *   <DiscoverySection />
 */
export default function DiscoverySection() {
  const [links, setLinks] = useState<DiscoveryLink[] | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    let cancelled = false;
    const client = supabase as unknown as {
      from: (table: string) => DiscoveryQuery;
    };
    client
      .from('discovery_queue')
      .select('id,title,url,source')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(20)
      .then(({ data, error }) => {
        if (cancelled || error || !Array.isArray(data)) return;
        setLinks(data.filter(isDiscoveryLink));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!isSupabaseConfigured || links === null || links.length === 0) return null;

  return (
    <section className="mb-8">
      <h2 className="text-lg font-bold">发现</h2>
      <p className="mt-1 text-sm text-neutral-500">
        来自开源社区的新鲜效果链接，由站长人工审核后展示；点开在新窗口查看原文。
      </p>
      <ul className="mt-3 divide-y divide-neutral-100 rounded-xl bg-white ring-1 ring-neutral-200">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition hover:bg-neutral-50"
            >
              <span className="min-w-0 truncate text-neutral-800">{link.title}</span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-500 ring-1 ring-neutral-200">
                  {link.source}
                </span>
                <span aria-hidden="true" className="text-xs text-neutral-400">
                  ↗
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
