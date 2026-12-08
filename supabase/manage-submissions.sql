-- ============================================================
-- 投稿管理：投稿人昵称列 + 审核 RPC
-- 用法：Supabase 控制台 → SQL Editor → 粘贴本文件全部内容 → Run
-- 注意：
-- - 管理页的查看与“退回待审核”不用跑这段 SQL 就能用；
-- - “通过 / 驳回”按钮与投稿人昵称入库，要等跑了这段 SQL 才生效。
-- ============================================================

-- 投稿人昵称（可选，不填为匿名）
alter table public.submissions
  add column if not exists submitter_name text;

-- 审核投稿：通过只允许从 pending 改 published；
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

grant execute on function public.moderate_submission(text, text, text) to anon, authenticated;
