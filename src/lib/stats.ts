/**
 * B 组：统计 / 收藏 / 排行的数据层
 *
 * 约定：
 * - Supabase client 从 '../lib/supabase' 导入（A 组提供）：
 *   `supabase` 为 client 或 null，`isSupabaseConfigured` 为 boolean。
 * - client 为 null（未配 Supabase）时所有函数走本地降级（localStorage），绝不抛错。
 * - 需要后端配合的表 / RPC（由协调员 / SQL 组建好，见各函数注释）：
 *   - 表 effect_stats：effect_id（主键）、views、clicks、favorites（int，默认 0）
 *   - 表 favorites：effect_id、client_id（行数即收藏数）
 *   - 表 submissions：id（主键）、status（'pending' 为待审核）
 *   - RPC toggle_favorite(p_effect_id text, p_client_id text)：切换收藏，
 *     返回切换后的最新收藏总数（number，或 { count: number }）
 *   - RPC increment_stat(p_effect_id text, p_field text)：p_field 取
 *     'views' | 'clicks'，在 effect_stats 表里对该列 +1，不存在则插入一行
 *   - RPC report_submission(p_effect_id text)：把已发布投稿改回 pending，返回是否改动
 */
import { isSupabaseConfigured, supabase } from '../lib/supabase';

/** localStorage keys（与其它组约定，不得改名） */
const CLIENT_ID_KEY = 'ixlib-client-id';
const VIEWED_DATES_KEY = 'ixlib-viewed-dates';
const LOCAL_STATS_KEY = 'ixlib-local-stats';
const FAVORITES_KEY = 'ixlib-favorites';

export interface EffectStats {
  views: number;
  clicks: number;
  favorites: number;
}

/** 每会话（模块级）已记过点击的效果 id：每会话每效果最多记一次 */
const clickedThisSession = new Set<string>();

/* ---------------- localStorage 安全读写（隐私模式等异常时静默降级） ---------------- */

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 存储不可用时静默降级，绝不抛错
  }
}

function toCount(value: unknown): number {
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? Math.max(0, n) : 0;
}

/** 本地日期 YYYY-MM-DD（按浏览器本地时区算“每天”） */
function todayLocal(): string {
  const d = new Date();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

function randomUuid(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    // 兜底：crypto.getRandomValues 生成 v4 UUID
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  } catch {
    return `ixlib-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

/** 浏览器唯一标识：crypto.randomUUID() 生成，存 localStorage（ixlib-client-id） */
export function getClientId(): string {
  try {
    const existing = window.localStorage.getItem(CLIENT_ID_KEY);
    if (existing) return existing;
  } catch {
    // 存储不可读时直接生成一个临时的
  }
  const id = randomUuid();
  try {
    window.localStorage.setItem(CLIENT_ID_KEY, id);
  } catch {
    // 存储不可写时只返回内存中的 id
  }
  return id;
}

interface LocalStatRow {
  views: number;
  clicks: number;
}

function incrementLocal(effectId: string, field: 'views' | 'clicks'): void {
  const all = readJson<Record<string, LocalStatRow>>(LOCAL_STATS_KEY, {});
  const row = all[effectId] ?? { views: 0, clicks: 0 };
  row[field] = toCount(row[field]) + 1;
  all[effectId] = row;
  writeJson(LOCAL_STATS_KEY, all);
}

/** 调 RPC increment_stat 给 effect_stats 表指定列 +1；失败静默，不抛错 */
async function incrementStat(effectId: string, field: 'views' | 'clicks'): Promise<void> {
  try {
    if (!supabase) return;
    const { error } = await supabase.rpc('increment_stat', {
      p_effect_id: effectId,
      p_field: field,
    });
    if (error) {
      // RPC 不存在或 RLS 拒绝时静默失败，不抛错、不影响页面
      return;
    }
  } catch {
    return;
  }
}

/**
 * 浏览计数：详情页挂载时调一次。
 * 每浏览器每天每效果只记一次（ixlib-viewed-dates 记日期守卫）。
 * 未配 Supabase 时只记本地（ixlib-local-stats），不报错。
 */
export function recordView(effectId: string): void {
  const viewed = readJson<Record<string, string>>(VIEWED_DATES_KEY, {});
  if (viewed[effectId] === todayLocal()) return;
  viewed[effectId] = todayLocal();
  writeJson(VIEWED_DATES_KEY, viewed);

  if (isSupabaseConfigured && supabase) {
    // fire-and-forget：不阻塞详情页渲染
    void incrementStat(effectId, 'views');
    return;
  }
  incrementLocal(effectId, 'views');
}

/**
 * 点击计数：演示区交互时调。
 * 模块级 Set 防抖，每会话每效果最多记一次。未配时记本地，不报错。
 */
export function recordClick(effectId: string): void {
  if (clickedThisSession.has(effectId)) return;
  clickedThisSession.add(effectId);

  if (isSupabaseConfigured && supabase) {
    void incrementStat(effectId, 'clicks');
    return;
  }
  incrementLocal(effectId, 'clicks');
}

/**
 * 切换收藏。本地收藏（ixlib-favorites，存 id 数组）始终是本浏览器的收藏
 * 事实来源（getFavoriteIds / isFavorited 都读它），所以无论是否配了
 * Supabase 都先翻转本地；配了时再调 RPC toggle_favorite 同步服务端。
 *
 * count 语义：该效果的最新收藏总数。
 * 取数方案：选方案一——直接用 toggle_favorite RPC 返回的最新总数，
 * 不再单独发 count 查询（见 getStats 注释）。未配 Supabase 时 count 为
 * 本效果的本地收藏数（已收藏 1，未收藏 0）。
 */
export async function toggleFavorite(
  effectId: string,
): Promise<{ favorited: boolean; count: number }> {
  const ids = getFavoriteIds();
  const index = ids.indexOf(effectId);
  const favorited = index === -1;
  if (favorited) ids.push(effectId);
  else ids.splice(index, 1);
  writeJson(FAVORITES_KEY, ids);

  let count = favorited ? 1 : 0;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.rpc('toggle_favorite', {
        p_effect_id: effectId,
        p_client_id: getClientId(),
      });
      if (!error) {
        // RPC 返回形态兼容 number 或 { count: number }；
        // 返回其它形态时回退到本地 1/0。
        if (typeof data === 'number' && Number.isFinite(data)) {
          count = data;
        } else if (data !== null && typeof data === 'object') {
          const maybe = (data as { count?: unknown }).count;
          if (typeof maybe === 'number' && Number.isFinite(maybe)) count = maybe;
        }
      }
    } catch {
      // RPC 失败时保留本地结果，不抛错
    }
  }
  return { favorited, count };
}

/**
 * 批量读统计。配了 Supabase 时读 effect_stats 表；未配时读本地计数。
 * 收藏数取数方案：读 effect_stats 表的 favorites 列——该列由后端
 * toggle_favorite RPC / 触发器与 favorites 表行数保持同步，本函数不另发
 * count 查询；未配时收藏数 = 本地是否收藏（1 或 0）。
 * 查不到某条效果时按 0 处理，绝不出现 NaN / undefined。
 * Supabase 查询失败时回退到本地计数，不抛错。
 */
export async function getStats(effectIds: string[]): Promise<Map<string, EffectStats>> {
  const result = new Map<string, EffectStats>();
  const zero = (): EffectStats => ({ views: 0, clicks: 0, favorites: 0 });
  for (const id of effectIds) result.set(id, zero());
  if (effectIds.length === 0) return result;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('effect_stats')
        .select('effect_id, views, clicks, favorites')
        .in('effect_id', effectIds);
      if (!error && Array.isArray(data)) {
        for (const raw of data as unknown[]) {
          const row = raw as Record<string, unknown>;
          if (typeof row.effect_id !== 'string') continue;
          result.set(row.effect_id, {
            views: toCount(row.views),
            clicks: toCount(row.clicks),
            favorites: toCount(row.favorites),
          });
        }
        return result;
      }
      // 查询失败时回退到本地计数，不抛错
    } catch {
      // 回退到本地计数
    }
  }

  const local = readJson<Record<string, LocalStatRow>>(LOCAL_STATS_KEY, {});
  const favoriteIds = new Set(getFavoriteIds());
  for (const id of effectIds) {
    const row = local[id];
    result.set(id, {
      views: row ? toCount(row.views) : 0,
      clicks: row ? toCount(row.clicks) : 0,
      favorites: favoriteIds.has(id) ? 1 : 0,
    });
  }
  return result;
}

/** 本地收藏 id 数组（读 ixlib-favorites）；损坏或不存在时返回 [] */
export function getFavoriteIds(): string[] {
  const raw = readJson<unknown>(FAVORITES_KEY, []);
  if (!Array.isArray(raw)) return [];
  return raw.filter((v): v is string => typeof v === 'string');
}

/** 本效果是否已被本浏览器收藏（读本地 ixlib-favorites） */
export function isFavorited(effectId: string): boolean {
  return getFavoriteIds().includes(effectId);
}

/**
 * 举报：将 submissions 表里该条 status 改回 pending（待审核）。
 * 只走 SECURITY DEFINER RPC report_submission，不直接 update 表，
 * 避免改动其它字段。未配 Supabase 时返回 false，不报错；
 * 更新失败（无此条 / 不是已发布状态）也返回 false。
 */
export async function reportSubmission(effectId: string): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;
  try {
    const { data, error } = await supabase.rpc('report_submission', {
      p_effect_id: effectId,
    });
    if (error) return false;
    return data === true;
  } catch {
    return false;
  }
}
