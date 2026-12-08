import { useEffect, useState } from 'react';
import { createElement } from 'react';
import type { ComponentType } from 'react';
import { effects as staticEffects } from '../data/effects';
import { COMPONENT_CATEGORIES, INTERACTION_TYPES } from '../data/effects';
import type { ComponentCategory, Effect, InteractionType } from '../types';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import SandboxDemo from '../components/SandboxDemo';

/** submissions 表的一行（Supabase 返回的原始字段，均为 snake_case） */
interface SubmissionRow {
  id: string;
  title_zh: string | null;
  title_en: string | null;
  component_category: string | null;
  interaction_type: string | null;
  description: string | null;
  prompt_zh: string | null;
  prompt_en: string | null;
  code_snippet: string | null;
  source_url: string | null;
  added_at: string | null;
  status: string | null;
}

function isComponentCategory(value: string | null): value is ComponentCategory {
  return value !== null && (COMPONENT_CATEGORIES.map((c) => c.value) as string[]).includes(value);
}

function isInteractionType(value: string | null): value is InteractionType {
  return value !== null && (INTERACTION_TYPES as string[]).includes(value);
}

/**
 * 把一行投稿转成 Effect。分类不在 8 类之内、或关键字段缺失的行直接丢弃。
 * demoComponent 为闭包组件：只走 SandboxDemo 沙箱渲染投稿的 codeSnippet，
 * 绝不用 dangerouslySetInnerHTML。
 */
function submissionToEffect(row: SubmissionRow): Effect | undefined {
  if (
    !isComponentCategory(row.component_category) ||
    !isInteractionType(row.interaction_type) ||
    !row.title_zh ||
    !row.title_en ||
    !row.description ||
    !row.prompt_zh ||
    !row.prompt_en ||
    !row.code_snippet
  ) {
    return undefined;
  }
  const code = row.code_snippet;
  const title = row.title_zh;
  const Demo: ComponentType = function UserSubmissionDemo() {
    return createElement(SandboxDemo, { code, title });
  };
  return {
    id: row.id,
    componentCategory: row.component_category,
    interactionType: row.interaction_type,
    titleZh: row.title_zh,
    titleEn: row.title_en,
    description: row.description,
    demoComponent: Demo,
    promptZh: row.prompt_zh,
    promptEn: row.prompt_en,
    codeSnippet: row.code_snippet,
    sourceUrl: row.source_url,
    addedAt: row.added_at ? String(row.added_at) : new Date().toISOString().slice(0, 10),
    source: 'user',
  };
}

/**
 * 合并效果列表：静态 400 条 + Supabase 里 status=published 的投稿。
 * 未配置 Supabase 时只返回静态 400 条，loading 为 false，绝不抛错；
 * 拉取失败时同样静默降级为仅静态条目。
 */
export function useEffects(): { effects: Effect[]; loading: boolean } {
  const [userEffects, setUserEffects] = useState<Effect[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    const client = supabase;
    async function load() {
      try {
        const { data, error } = await client
          .from('submissions')
          .select('*')
          .eq('status', 'published')
          .order('added_at', { ascending: false });
        if (cancelled) return;
        if (error || !data) {
          setUserEffects([]);
        } else {
          const staticIds = new Set(staticEffects.map((e) => e.id));
          const mapped = (data as SubmissionRow[])
            .map(submissionToEffect)
            .filter((e): e is Effect => e !== undefined && !staticIds.has(e.id));
          setUserEffects(mapped);
        }
        setLoading(false);
      } catch {
        if (cancelled) return;
        setUserEffects([]);
        setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { effects: [...staticEffects, ...userEffects], loading };
}
