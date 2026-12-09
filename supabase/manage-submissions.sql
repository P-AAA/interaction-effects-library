-- ============================================================
-- 投稿管理：投稿人昵称列 + 审核 RPC + 收回匿名审核权限
-- 用法：Supabase 控制台 → SQL Editor → 粘贴本文件全部内容 → Run
-- 注意：
-- - 管理页已改成仅查看（2026-12-09），审核改到 Supabase 后台 Table Editor，
--   直接改 submissions 表的 status 字段；
-- - 末尾的 revoke 会收回匿名调用 moderate_submission 的权限，
--   免得有人绕过页面直接调接口改状态；投稿人昵称入库不受影响。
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

-- 管理页已改成仅查看（2026-12-09）：审核改到 Supabase 后台 Table Editor，
-- 直接改 submissions 表的 status 字段；这里收回匿名调用权限，
-- 免得有人绕过页面直接调接口改状态。
revoke execute on function public.moderate_submission(text, text, text) from anon, authenticated;
