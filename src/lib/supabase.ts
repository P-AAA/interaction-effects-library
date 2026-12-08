import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase 客户端（单例）。
 *
 * 未配置环境变量时导出 null client + isSupabaseConfigured = false，
 * 全站其它代码必须做 null 守卫（先判 isSupabaseConfigured / supabase 是否为 null，
 * 再调用），不得因 client 为 null 而崩溃；未配置时计数、收藏、投稿等
 * 依赖后端的功能应静默降级为仅本地行为。
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured: boolean = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;
