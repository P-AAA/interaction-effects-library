import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import * as Collapsible from '@radix-ui/react-collapsible';
import { Link } from 'react-router-dom';
import type { Effect } from '../types';
import { recordClick, recordView } from '../lib/stats';
import { EffectStats, FavoriteButton, ReportButton } from './EffectStats';
import LazyDemo from './LazyDemo';

/** 复制按钮：写剪贴板失败时回退到 textarea + execCommand */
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

/** 轻量 HTML 高亮：注释灰、标签名蓝、字符串琥珀（后续可换 highlight.js） */
function highlightHtml(code: string): string {
  const esc = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(
    /(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*")/g,
    (m, comment: string | undefined, tag: string | undefined, str: string | undefined) => {
      if (comment) return `<span class="text-neutral-500">${comment}</span>`;
      if (tag) return `<span class="text-sky-300">${tag}</span>`;
      if (str) return `<span class="text-amber-300">${str}</span>`;
      return m;
    },
  );
}

/** 折叠面板（Radix Collapsible，平滑高度动画见 index.css）；代码面板默认展开。
 * 传入 open/onOpenChange 时为受控模式（详情页“点击查看代码”用来确保代码面板展开）。 */
function Panel({
  title,
  action,
  children,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : innerOpen;
  const handleChange = (v: boolean) => {
    if (isControlled) onOpenChange?.(v);
    else setInnerOpen(v);
  };
  return (
    <Collapsible.Root
      open={open}
      onOpenChange={handleChange}
      className="overflow-hidden rounded-xl bg-white ring-1 ring-neutral-200"
    >
      <div className="flex items-center justify-between gap-2 pl-2 pr-3">
        <Collapsible.Trigger className="flex flex-1 items-center justify-between gap-2 py-3 pl-2 pr-1 text-left text-sm font-semibold outline-none hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-sky-500">
          <span>{title}</span>
          <span
            className={`text-3xl leading-none text-neutral-700 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          >
            ▾
          </span>
        </Collapsible.Trigger>
        {action}
      </div>
      <Collapsible.Content className="CollapsibleContent">
        <div className="border-t border-neutral-100 px-4 py-3">{children}</div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

/** 上一个 / 下一个效果：轮播箭头样式，固定在显示区域左右边缘中央，
 * 只在同个一级分类里按热度顺序走，不回首页；到头时对应按钮置灰不可点。
 * 左右位置见 index.css 的 .effect-side-nav（桌面端用 --sidebar-offset 避开侧边栏）。 */
function SideNav({ prev, next }: { prev?: Effect; next?: Effect }) {
  const btnClass =
    'effect-side-nav flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-2xl leading-none text-neutral-700 shadow-md ring-1 ring-neutral-300 backdrop-blur transition hover:bg-white hover:text-neutral-900';
  const disabledClass =
    'effect-side-nav flex h-11 w-11 cursor-default items-center justify-center rounded-full bg-white/60 text-2xl leading-none text-neutral-300 shadow-md ring-1 ring-neutral-200 backdrop-blur';
  return (
    <>
      {prev ? (
        <Link
          to={`/effect/${prev.id}`}
          aria-label={`上一个：${prev.titleZh}`}
          title={`上一个：${prev.titleZh}`}
          className={`${btnClass} effect-side-nav-left`}
        >
          ‹
        </Link>
      ) : (
        <span aria-hidden="true" className={`${disabledClass} effect-side-nav-left`}>
          ‹
        </span>
      )}
      {next ? (
        <Link
          to={`/effect/${next.id}`}
          aria-label={`下一个：${next.titleZh}`}
          title={`下一个：${next.titleZh}`}
          className={`${btnClass} effect-side-nav-right`}
        >
          ›
        </Link>
      ) : (
        <span aria-hidden="true" className={`${disabledClass} effect-side-nav-right`}>
          ›
        </span>
      )}
    </>
  );
}

/** 效果详情：放大演示区 → 描述 → 三个折叠面板（代码默认展开）→ 来源链接 */
export default function EffectDetail({
  effect,
  prev,
  next,
}: {
  effect: Effect;
  prev?: Effect;
  next?: Effect;
}) {
  const Demo = effect.demoComponent;
  // 浏览递增完成后重拉统计：先乐观 +1 立即显示，再以后台数为准
  const [statsRefreshKey, setStatsRefreshKey] = useState(0);
  const [viewBump, setViewBump] = useState(0);
  // 代码面板受控开关（默认展开）+ 滚动定位
  const [codeOpen, setCodeOpen] = useState(true);
  const codePanelRef = useRef<HTMLDivElement>(null);

  const scrollToCode = () => {
    setCodeOpen(true);
    // 等展开状态提交后再滚动，避免还在闭合高度时定位不准
    window.setTimeout(() => {
      codePanelRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  useEffect(() => {
    setViewBump(0);
    let cancelled = false;
    recordView(effect.id).then((counted) => {
      if (cancelled || !counted) return;
      setViewBump(1);
      setStatsRefreshKey((k) => k + 1);
    });
    return () => {
      cancelled = true;
    };
  }, [effect.id]);

  return (
    <div>
      <SideNav prev={prev} next={next} />
      <Link
        to={`/category/${encodeURIComponent(effect.componentCategory)}`}
        className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-700 transition hover:bg-neutral-100"
      >
        ← 返回 {effect.componentCategory}
      </Link>
      <h1 className="mt-2 text-2xl font-bold">
        {effect.titleZh}{' '}
        <span className="text-base font-normal text-neutral-400">{effect.titleEn}</span>
      </h1>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <Link
          to={`/category/${encodeURIComponent(effect.componentCategory)}`}
          className="rounded-full bg-neutral-900 px-2.5 py-0.5 text-xs text-white hover:bg-neutral-700"
        >
          {effect.componentCategory}
        </Link>
        <Link
          to={`/category/${encodeURIComponent(effect.componentCategory)}/${encodeURIComponent(effect.interactionType)}`}
          className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-600 ring-1 ring-neutral-200 hover:bg-neutral-200"
        >
          {effect.interactionType}
        </Link>
        {effect.source === 'user' && (
          <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs text-sky-600 ring-1 ring-sky-200">
            用户投稿
          </span>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <p className="text-xs text-neutral-400">添加于 {effect.addedAt}</p>
        <EffectStats
          effectId={effect.id}
          refreshKey={statsRefreshKey}
          extraViews={viewBump}
          onRefreshed={() => setViewBump(0)}
        />
        <div className="flex items-center gap-1.5">
          <FavoriteButton effectId={effect.id} />
          {effect.source === 'user' && <ReportButton effectId={effect.id} />}
        </div>
      </div>

      <div
        onPointerDownCapture={() => recordClick(effect.id)}
        className="mt-4 h-80 overflow-hidden rounded-2xl bg-neutral-50 p-4 ring-1 ring-neutral-200"
      >
        <LazyDemo demo={Demo} eager />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">{effect.description}</p>

      <button
        type="button"
        onClick={scrollToCode}
        className="mt-4 inline-block text-xs text-neutral-400 transition hover:text-neutral-700 hover:underline"
      >
        点击查看代码 ↓
      </button>

      <div className="mt-3 space-y-3">
        <Panel title="中文提示词" action={<CopyButton text={effect.promptZh} />}>
          <p className="text-sm leading-relaxed">{effect.promptZh}</p>
        </Panel>
        <Panel title="English Prompt" action={<CopyButton text={effect.promptEn} />}>
          <p className="text-sm leading-relaxed">{effect.promptEn}</p>
        </Panel>
        <div ref={codePanelRef} className="scroll-mt-24">
          <Panel
            title="代码"
            open={codeOpen}
            onOpenChange={setCodeOpen}
            action={<CopyButton text={effect.codeSnippet} />}
          >
            <pre className="code-scroll max-h-96 overflow-auto rounded-lg bg-neutral-900 p-4 font-mono text-xs leading-relaxed text-neutral-100">
              <code dangerouslySetInnerHTML={{ __html: highlightHtml(effect.codeSnippet) }} />
            </pre>
            <p className="mt-2 text-xs text-neutral-400">
              上面是可独立运行的单文件 HTML，保存为 .html 直接用浏览器打开即可。
            </p>
          </Panel>
        </div>
      </div>

      {effect.sourceUrl && (
        <p className="mt-4 text-sm text-neutral-500">
          来源：
          <a
            href={effect.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sky-600 hover:underline"
          >
            {effect.sourceUrl}
          </a>
        </p>
      )}
    </div>
  );
}
