-- ============================================================
-- 交互设计案例库 · Supabase 数据库结构
-- 用法：Supabase 控制台 → SQL Editor → 粘贴本文件全部内容 → Run
-- 注意：本文件只在 Supabase 上执行过设计自查，未在真实项目上验证。
-- ============================================================

-- ---------- 1. 投稿效果 submissions ----------
create table if not exists public.submissions (
  id text primary key, -- 形如 user-<随机串>，由前端生成
  title_zh text not null,
  title_en text not null,
  component_category text not null, -- 一级分类（8 类之一）
  interaction_type text not null,   -- 二级分类（8 类之一）
  description text not null,
  prompt_zh text not null,
  prompt_en text not null,
  code_snippet text not null,      -- 投稿提交的独立 HTML 演示代码
  source_url text,                 -- 可空：原作者/来源链接
  status text not null default 'pending'
    check (status in ('pending', 'published', 'rejected')),
  reject_reason text,              -- 可空：驳回原因
  author_client_id text not null,  -- 投稿者浏览器生成的 client_id
  submitter_name text,             -- 可空：投稿人昵称，不填为匿名
  created_at timestamptz not null default now(),
  added_at timestamptz             -- 发布入库时填入（即“添加日期”）
);

create index if not exists submissions_status_idx
  on public.submissions (status, created_at desc);

-- ---------- 2. 效果统计 effect_stats ----------
create table if not exists public.effect_stats (
  effect_id text primary key, -- 与内置效果 id / 投稿 id 对应
  views int not null default 0,
  clicks int not null default 0,
  favorites int not null default 0, -- 与 favorites 表行数保持同步（由 toggle_favorite 维护）
  updated_at timestamptz not null default now()
);

-- ---------- 3. 收藏 favorites ----------
create table if not exists public.favorites (
  effect_id text not null,
  client_id text not null, -- 浏览器生成的匿名 client_id
  created_at timestamptz not null default now(),
  primary key (effect_id, client_id)
);

create index if not exists favorites_client_id_idx
  on public.favorites (client_id, created_at desc);

-- ---------- 4. 发现队列 discovery_queue ----------
-- 链接级自动发现（爬虫/GitHub Action）先写入此表，人工审核后才入库。
create table if not exists public.discovery_queue (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null,
  source text not null, -- 发现来源，如 'github' / 'codepen' / 'rss'
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists discovery_queue_status_idx
  on public.discovery_queue (status, created_at desc);

-- ============================================================
-- 5. RPC 函数（SECURITY DEFINER）
-- 计数只能走 RPC 改，anon 角色无法直接 update effect_stats。
-- 计数类函数都用 upsert，保证 effect_stats 行不存在时自动创建。
-- ============================================================

-- 浏览量 +1，返回新的浏览量
create or replace function public.increment_view(p_effect_id text)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  v_views int;
begin
  insert into public.effect_stats (effect_id, views, clicks, favorites)
  values (p_effect_id, 1, 0, 0)
  on conflict (effect_id) do update
    set views = public.effect_stats.views + 1,
        updated_at = now()
  returning views into v_views;
  return v_views;
end;
$$;

-- 点击量 +1，返回新的点击量
create or replace function public.increment_click(p_effect_id text)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  v_clicks int;
begin
  insert into public.effect_stats (effect_id, views, clicks, favorites)
  values (p_effect_id, 0, 1, 0)
  on conflict (effect_id) do update
    set clicks = public.effect_stats.clicks + 1,
        updated_at = now()
  returning clicks into v_clicks;
  return v_clicks;
end;
$$;

-- 通用计数 +1（前端 stats.ts 用）：p_field 取 'views' | 'clicks'，
-- 其它值直接忽略；行不存在时自动创建。
create or replace function public.increment_stat(p_effect_id text, p_field text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_field = 'views' then
    insert into public.effect_stats (effect_id, views, clicks, favorites)
    values (p_effect_id, 1, 0, 0)
    on conflict (effect_id) do update
      set views = public.effect_stats.views + 1,
          updated_at = now();
  elsif p_field = 'clicks' then
    insert into public.effect_stats (effect_id, views, clicks, favorites)
    values (p_effect_id, 0, 1, 0)
    on conflict (effect_id) do update
      set clicks = public.effect_stats.clicks + 1,
          updated_at = now();
  end if;
end;
$$;

-- 收藏切换：已收藏则取消，未收藏则收藏；返回新的收藏总数
create or replace function public.toggle_favorite(p_effect_id text, p_client_id text)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count int;
begin
  -- 先保证 effect_stats 行存在（后续排行/统计直接读它）
  insert into public.effect_stats (effect_id, views, clicks, favorites)
  values (p_effect_id, 0, 0, 0)
  on conflict (effect_id) do nothing;

  if exists (
    select 1 from public.favorites
    where effect_id = p_effect_id and client_id = p_client_id
  ) then
    delete from public.favorites
    where effect_id = p_effect_id and client_id = p_client_id;
  else
    insert into public.favorites (effect_id, client_id)
    values (p_effect_id, p_client_id);
  end if;

  select count(*)::int into v_count
  from public.favorites
  where effect_id = p_effect_id;

  -- 把最新收藏数同步回 effect_stats.favorites，供排行直接读
  update public.effect_stats
  set favorites = v_count, updated_at = now()
  where effect_id = p_effect_id;

  return v_count;
end;
$$;

-- 举报投稿：仅把已发布的投稿改回 pending 待审核；返回是否确实改了一行。
-- 前端举报不直接 update submissions 表，只走这个函数，避免改动其它字段。
create or replace function public.report_submission(p_effect_id text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_updated int;
begin
  update public.submissions
  set status = 'pending'
  where id = p_effect_id and status = 'published';
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  return v_updated > 0;
end;
$$;

-- 审核投稿（投稿管理页用）：通过只允许从 pending 改 published；
-- 驳回允许从 pending 或 published 改 rejected，驳回原因写入 reject_reason；
-- 其它状态值一律返回 false；返回是否确实改了一行。
create or replace function public.moderate_submission(p_id text, p_status text, p_reason text default null)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_updated int;
begin
  if p_status not in ('published', 'rejected') then
    return false;
  end if;

  if p_status = 'published' then
    update public.submissions
    set status = 'published', reject_reason = null
    where id = p_id and status = 'pending';
  else
    update public.submissions
    set status = 'rejected', reject_reason = p_reason
    where id = p_id and status in ('pending', 'published');
  end if;
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  return v_updated > 0;
end;
$$;

grant execute on function public.increment_view(text) to anon, authenticated;
grant execute on function public.increment_click(text) to anon, authenticated;
grant execute on function public.increment_stat(text, text) to anon, authenticated;
grant execute on function public.toggle_favorite(text, text) to anon, authenticated;
grant execute on function public.report_submission(text) to anon, authenticated;
-- 管理页已改成仅查看（2026-12-09）：不给匿名调用审核函数的权限，
-- 审核改到 Supabase 后台 Table Editor 里直接改 status 字段。
revoke execute on function public.moderate_submission(text, text, text) from anon, authenticated;

-- ============================================================
-- 6. RLS（行级安全）
-- ============================================================
alter table public.submissions enable row level security;
alter table public.effect_stats enable row level security;
alter table public.favorites enable row level security;
alter table public.discovery_queue enable row level security;

-- 所有表：anon 可读
create policy "anon read submissions"
  on public.submissions for select to anon using (true);
create policy "anon read effect_stats"
  on public.effect_stats for select to anon using (true);
create policy "anon read favorites"
  on public.favorites for select to anon using (true);
create policy "anon read discovery_queue"
  on public.discovery_queue for select to anon using (true);

-- submissions：anon 可插入；status 允许 pending 或 published。
-- 本站投稿校验通过即自动发布（前端直接写 status='published'），
-- 因此 with check 放行这两个值；rejected 只能由站长在后台改。
create policy "anon insert submissions"
  on public.submissions for insert to anon
  with check (status in ('pending', 'published'));

-- favorites：anon 可增删自己的行。
-- 说明：本站无登录，anon 角色没有 auth.uid() 可校验；
-- “自己的行”靠前端传入本机 client_id，服务端不做身份校验，
-- 增删时只能操作与所传 client_id 匹配的行是前端约定。
create policy "anon insert favorites"
  on public.favorites for insert to anon with check (true);
create policy "anon delete favorites"
  on public.favorites for delete to anon using (true);

-- effect_stats：不给 anon 任何 insert/update/delete 策略，
-- 计数只能走上面的 SECURITY DEFINER RPC 函数。

-- discovery_queue：只读开放给 anon；写入由发现脚本用 service_role key
--（service_role 绕过 RLS）执行，不在此建 anon 写策略。

-- ============================================================
-- 7. 表级授权（GRANT）
-- 说明：RLS 策略只是“放行条件”，角色还必须先有表级权限，
-- 否则会报 permission denied for table。anon 读 4 张表，
-- 写 submissions / favorites（删除只限 favorites）。
-- ============================================================
grant select on public.submissions to anon;
grant select on public.effect_stats to anon;
grant select on public.favorites to anon;
grant select on public.discovery_queue to anon;
grant insert on public.submissions to anon;
grant insert on public.favorites to anon;
grant delete on public.favorites to anon;
