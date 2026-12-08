import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import SandboxDemo from '../components/SandboxDemo';

/**
 * 投稿管理页 /manage：
 * - 读 submissions 全表（按投稿时间倒序），顶部显示总数与各状态数量，状态筛选 tabs；
 * - 每条显示标题、分类、状态、投稿人（昵称，没有为匿名）、投稿日期（本地时间）；
 *   点开看完整内容：描述、中英文提示词、代码（复制 + 沙箱预览）、来源链接、驳回原因；
 * - 操作：通过（pending → published）、驳回（pending / published → rejected，可填原因）、
 *   退回待审核（published → pending，走已有的 report_submission RPC）；
 *   通过/驳回走新 RPC moderate_submission（见 supabase/manage-submissions.sql，
 *   用户跑了那段 SQL 才生效；没跑时操作会报失败，不影响查看与退回待审核）。
 */

type SubmissionStatus = 'published' | 'pending' | 'rejected';

interface SubmissionRow {
  id: string;
  title_zh: string;
  title_en: string;
  component_category: string;
  interaction_type: string;
  description: string;
  prompt_zh: string;
  prompt_en: string;
  code_snippet: string;
  source_url: string | null;
  status: SubmissionStatus;
  reject_reason: string | null;
  author_client_id: string;
  /** submitter_name 列是后加的；没跑 SQL 时 select('*') 里没有这个键 */
  submitter_name?: string | null;
  created_at: string;
  added_at: string | null;
}

const STATUS_META: Record<SubmissionStatus, { label: string; badge: string }> = {
  published: { label: '已发布', badge: 'bg-green-50 text-green-700 ring-green-200' },
  pending: { label: '待审核', badge: 'bg-amber-50 text-amber-700 ring-amber-200' },
  rejected: { label: '已驳回', badge: 'bg-red-50 text-red-700 ring-red-200' },
};

const FILTERS = [
  { key: 'all', label: '全部' },
  { key: 'published', label: '已发布' },
  { key: 'pending', label: '待审核' },
  { key: 'rejected', label: '已驳回' },
] as const;

type FilterKey = (typeof FILTERS)[number]['key'];

/** 投稿日期按浏览器本地时间显示：年月日 时:分 */
function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function normalizeRow(raw: unknown): SubmissionRow {
  const r = raw as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === 'string' ? v : '');
  const status =
    r.status === 'published' || r.status === 'rejected'
      ? (r.status as SubmissionStatus)
      : 'pending';
  return {
    id: str(r.id),
    title_zh: str(r.title_zh),
    title_en: str(r.title_en),
    component_category: str(r.component_category),
    interaction_type: str(r.interaction_type),
    description: str(r.description),
    prompt_zh: str(r.prompt_zh),
    prompt_en: str(r.prompt_en),
    code_snippet: str(r.code_snippet),
    source_url: typeof r.source_url === 'string' ? r.source_url : null,
    status,
    reject_reason: typeof r.reject_reason === 'string' ? r.reject_reason : null,
    author_client_id: str(r.author_client_id),
    submitter_name: typeof r.submitter_name === 'string' ? r.submitter_name : null,
    created_at: str(r.created_at),
    added_at: typeof r.added_at === 'string' ? r.added_at : null,
  };
}

/** 复制按钮：写剪贴板失败时回退到 textarea + execCommand（与详情页一致） */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="shrink-0 rounded-lg bg-neutral-900 px-2.5 py-1 text-xs font-medium text-white outline-none hover:bg-neutral-700 focus-visible:ring-2 focus-visible:ring-sky-500"
    >
      {copied ? '已复制 ✓' : '复制'}
    </button>
  );
}

const btnBase =
  'rounded-lg px-3 py-1.5 text-xs font-medium ring-1 transition disabled:opacity-50';
const btnPrimary = `${btnBase} bg-neutral-900 text-white ring-neutral-900 hover:bg-neutral-700`;
const btnDanger = `${btnBase} bg-white text-red-700 ring-red-200 hover:bg-red-50`;
const btnGhost = `${btnBase} bg-white text-neutral-700 ring-neutral-200 hover:bg-neutral-100`;

export default function ManagePage() {
  const [rows, setRows] = useState<SubmissionRow[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [filter, setFilter] = useState<FilterKey>('all');
  const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    let cancelled = false;
    setLoadError(null);
    supabase
      .from('submissions')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          setLoadError(error.message);
          setRows([]);
          return;
        }
        setRows(((data ?? []) as unknown[]).map(normalizeRow));
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const counts = useMemo(() => {
    const c = { all: 0, published: 0, pending: 0, rejected: 0 };
    for (const r of rows ?? []) {
      c.all += 1;
      c[r.status] += 1;
    }
    return c;
  }, [rows]);

  const filtered = useMemo(
    () => (rows ?? []).filter((r) => filter === 'all' || r.status === filter),
    [rows, filter],
  );

  async function runModerate(
    row: SubmissionRow,
    status: 'published' | 'rejected',
    reason: string | null,
  ) {
    if (!supabase) return;
    setBusyId(row.id);
    setNotice(null);
    const { data, error } = await supabase.rpc('moderate_submission', {
      p_id: row.id,
      p_status: status,
      p_reason: reason,
    });
    setBusyId(null);
    if (error) {
      setNotice({
        kind: 'err',
        text: `${status === 'published' ? '通过' : '驳回'}失败：${error.message}`,
      });
      return;
    }
    if (data !== true) {
      setNotice({
        kind: 'err',
        text: '操作未生效：该投稿状态可能已变化，请刷新后重试。',
      });
      return;
    }
    setNotice({
      kind: 'ok',
      text:
        status === 'published'
          ? `已通过「${row.title_zh}」`
          : `已驳回「${row.title_zh}」`,
    });
    setRejectingId(null);
    setRejectReason('');
    setReloadKey((k) => k + 1);
  }

  async function sendBackToPending(row: SubmissionRow) {
    if (!supabase) return;
    setBusyId(row.id);
    setNotice(null);
    const { data, error } = await supabase.rpc('report_submission', {
      p_effect_id: row.id,
    });
    setBusyId(null);
    if (error) {
      setNotice({ kind: 'err', text: `退回待审核失败：${error.message}` });
      return;
    }
    if (data !== true) {
      setNotice({
        kind: 'err',
        text: '操作未生效：该投稿状态可能已变化，请刷新后重试。',
      });
      return;
    }
    setNotice({ kind: 'ok', text: `已把「${row.title_zh}」退回待审核` });
    setReloadKey((k) => k + 1);
  }

  if (!isSupabaseConfigured) {
    return (
      <div>
        <h1 className="text-2xl font-bold">投稿管理</h1>
        <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">
          投稿管理需要配置 Supabase：当前未配置后端，暂时无法查看投稿。
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-bold">投稿管理</h1>
        <p className="mt-1 text-sm text-neutral-500">
          别人从网站投稿的效果都在这里：谁投的、什么时候投的、投了什么内容；通过、驳回或退回待审核。
        </p>
      </div>

      {notice && (
        <div
          className={`mb-4 flex items-start justify-between gap-3 rounded-xl px-4 py-3 text-sm ring-1 ${
            notice.kind === 'ok'
              ? 'bg-green-50 text-green-800 ring-green-200'
              : 'bg-red-50 text-red-800 ring-red-200'
          }`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="关闭提示"
            className="shrink-0 text-base leading-none opacity-60 hover:opacity-100"
          >
            ×
          </button>
        </div>
      )}

      {loadError && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-700 ring-1 ring-amber-200">
          <span>投稿列表读取失败：{loadError}</span>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-xs font-medium ring-1 ring-amber-300 hover:bg-amber-100"
          >
            重试
          </button>
        </div>
      )}

      {/* 总数与各状态数量 */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            ['投稿总数', counts.all],
            ['已发布', counts.published],
            ['待审核', counts.pending],
            ['已驳回', counts.rejected],
          ] as const
        ).map(([label, value]) => (
          <div key={label} className="rounded-xl bg-white p-4 ring-1 ring-neutral-200">
            <p className="text-xs text-neutral-500">{label}</p>
            <p className="mt-1 text-2xl font-bold text-neutral-900">{value}</p>
          </div>
        ))}
      </div>

      {/* 状态筛选 */}
      <div className="mt-4 flex flex-wrap gap-2">
        {FILTERS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setFilter(t.key)}
            className={`rounded-full px-3.5 py-1.5 text-sm transition ${
              filter === t.key
                ? 'bg-neutral-900 font-medium text-white'
                : 'bg-white text-neutral-700 ring-1 ring-neutral-200 hover:bg-neutral-100'
            }`}
          >
            {t.label} {counts[t.key]}
          </button>
        ))}
      </div>

      {rows === null ? (
        <div className="mt-4 rounded-xl bg-white p-8 text-center ring-1 ring-neutral-200">
          <p className="text-sm text-neutral-500">正在加载…</p>
        </div>
      ) : rows.length === 0 ? (
        <div className="mt-4 rounded-xl bg-white p-8 text-center ring-1 ring-neutral-200">
          <p className="text-sm text-neutral-500">还没有人投稿</p>
          <Link to="/submit" className="mt-3 inline-block text-sm text-sky-600 hover:underline">
            去投稿页看看
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-4 rounded-xl bg-white p-8 text-center ring-1 ring-neutral-200">
          <p className="text-sm text-neutral-500">该状态下没有投稿</p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {filtered.map((row) => {
            const isExpanded = expandedId === row.id;
            const isRejecting = rejectingId === row.id;
            const busy = busyId === row.id;
            const submitter = row.submitter_name?.trim()
              ? row.submitter_name.trim()
              : '匿名';
            return (
              <div key={row.id} className="rounded-xl bg-white p-4 ring-1 ring-neutral-200">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-neutral-900">
                      {row.title_zh}{' '}
                      <span className="text-sm font-normal text-neutral-400">
                        {row.title_en}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                      {row.component_category} · {row.interaction_type} ｜ 投稿人：
                      {submitter} ｜ {formatDate(row.created_at)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${STATUS_META[row.status].badge}`}
                  >
                    {STATUS_META[row.status].label}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : row.id)}
                    className={btnGhost}
                  >
                    {isExpanded ? '收起内容 ↑' : '查看完整内容 ↓'}
                  </button>
                  {row.status === 'pending' && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => runModerate(row, 'published', null)}
                      className={btnPrimary}
                    >
                      通过
                    </button>
                  )}
                  {row.status === 'published' && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => sendBackToPending(row)}
                      className={btnGhost}
                    >
                      退回待审核
                    </button>
                  )}
                  {(row.status === 'pending' || row.status === 'published') && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        setRejectingId(isRejecting ? null : row.id);
                        setRejectReason('');
                      }}
                      className={btnDanger}
                    >
                      驳回
                    </button>
                  )}
                  {row.status === 'published' && (
                    <Link to={`/effect/${row.id}`} className={`${btnGhost} inline-flex items-center`}>
                      在网站上查看 →
                    </Link>
                  )}
                </div>

                {isRejecting && (
                  <div className="mt-3 rounded-lg bg-red-50 p-3 ring-1 ring-red-100">
                    <label
                      htmlFor={`reject-reason-${row.id}`}
                      className="mb-1 block text-xs font-medium text-red-800"
                    >
                      驳回原因（可选，会显示给投稿管理看）
                    </label>
                    <textarea
                      id={`reject-reason-${row.id}`}
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      rows={2}
                      className="w-full rounded-lg border border-red-200 bg-white px-3 py-2 text-sm outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                      placeholder="如：分类不合逻辑 / 代码无法独立运行…"
                    />
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          runModerate(row, 'rejected', rejectReason.trim() || null)
                        }
                        className={btnDanger}
                      >
                        确认驳回
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setRejectingId(null);
                          setRejectReason('');
                        }}
                        className={btnGhost}
                      >
                        取消
                      </button>
                    </div>
                  </div>
                )}

                {row.reject_reason && (
                  <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 ring-1 ring-red-100">
                    驳回原因：{row.reject_reason}
                  </p>
                )}

                {isExpanded && (
                  <div className="mt-4 space-y-4 border-t border-neutral-100 pt-4">
                    <div>
                      <p className="text-xs font-medium text-neutral-500">描述</p>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-700">
                        {row.description}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-neutral-500">中文提示词</p>
                      <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-neutral-700">
                        {row.prompt_zh}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-neutral-500">English Prompt</p>
                      <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-neutral-700">
                        {row.prompt_en}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-medium text-neutral-500">代码</p>
                        <CopyButton text={row.code_snippet} />
                      </div>
                      <div className="mt-2 h-80 overflow-hidden rounded-xl bg-neutral-50 ring-1 ring-neutral-200">
                        <SandboxDemo code={row.code_snippet} title={row.title_zh} />
                      </div>
                      <p className="mt-2 text-xs text-neutral-400">
                        上面是投稿提交的单文件 HTML，在沙箱中运行，不会接触本站页面。
                      </p>
                    </div>
                    {row.source_url && (
                      <p className="text-sm text-neutral-500">
                        来源：
                        <a
                          href={row.source_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sky-600 hover:underline"
                        >
                          {row.source_url}
                        </a>
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
