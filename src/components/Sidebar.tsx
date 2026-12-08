import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useMatch } from 'react-router-dom';
import { COMPONENT_CATEGORIES } from '../data/effects';
import { VALID_COMBOS } from '../lib/validation';
import { useEffects } from '../lib/useEffects';
import type { ComponentCategory } from '../types';

interface SidebarProps {
  /** 移动端抽屉是否打开（桌面端始终显示） */
  open: boolean;
  /** 关闭移动端抽屉 */
  onClose: () => void;
  /** 桌面端是否已折叠成窄条（只影响桌面端，移动端抽屉不变） */
  collapsed: boolean;
  /** 切换桌面端折叠状态 */
  onToggleCollapse: () => void;
  /** 桌面端侧边栏宽度（px，拖拽调整，180–360） */
  width: number;
  /** 宽度变化（拖拽时实时回调，App 负责 clamp + 持久化） */
  onWidthChange: (width: number) => void;
}

const TOP_LINKS = [
  { to: '/', label: '首页', end: true },
  { to: '/favorites', label: '我的收藏', end: false },
  { to: '/submit', label: '投稿', end: false },
  { to: '/analytics', label: '数据分析', end: false },
] as const;

function isComponentCategory(value: string | undefined): value is ComponentCategory {
  return (
    value !== undefined &&
    (COMPONENT_CATEGORIES.map((c) => c.value) as string[]).includes(value)
  );
}

/**
 * 左侧边栏目录：
 * - 桌面端：宽 248px、白色背景、右边框、独立滚动，随页面固定；
 * - 移动端：收成抽屉，汉堡按钮打开，点链接后自动收起。
 * 内容顺序：首页 / 我的收藏 / 投稿，分隔线，8 个一级分类（可折叠），
 * 二级只用 VALID_COMBOS 矩阵里的合法组合；当前路由对应的一级/二级高亮，
 * 当前一级分组按路由自动展开；每项后带该分类的效果数。
 */
export default function Sidebar({
  open,
  onClose,
  collapsed,
  onToggleCollapse,
  width,
  onWidthChange,
}: SidebarProps) {
  const { effects } = useEffects();
  const matchType = useMatch('/category/:componentCategory/:interactionType');
  const matchCat = useMatch('/category/:componentCategory');
  const rawCat = matchType?.params.componentCategory ?? matchCat?.params.componentCategory;
  const activeCategory = isComponentCategory(rawCat) ? rawCat : undefined;
  const activeType = matchType?.params.interactionType;

  const [expanded, setExpanded] = useState<Set<ComponentCategory>>(new Set());

  // 拖拽调宽：桌面端侧边栏右边缘手柄；折叠（窄边）时禁用
  const [resizing, setResizing] = useState(false);
  const dragState = useRef({ startX: 0, startWidth: 248 });
  const onWidthChangeRef = useRef(onWidthChange);
  onWidthChangeRef.current = onWidthChange;

  useEffect(() => {
    if (!resizing) return;
    const onMove = (e: PointerEvent) => {
      const next = Math.min(
        360,
        Math.max(180, dragState.current.startWidth + (e.clientX - dragState.current.startX)),
      );
      onWidthChangeRef.current(next);
    };
    const onUp = () => {
      setResizing(false);
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
    };
  }, [resizing]);

  const startResize = useCallback(
    (e: React.PointerEvent) => {
      if (collapsed) return;
      e.preventDefault();
      dragState.current = { startX: e.clientX, startWidth: width };
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'ew-resize';
      setResizing(true);
    },
    [collapsed, width],
  );

  // 当前路由对应的一级分组自动展开
  useEffect(() => {
    if (activeCategory) {
      setExpanded((prev) => {
        if (prev.has(activeCategory)) return prev;
        const next = new Set(prev);
        next.add(activeCategory);
        return next;
      });
    }
  }, [activeCategory]);

  // 全部折叠 / 全部展开：只要还有展开的目录，按钮就是“全部折叠”
  const anyExpanded = expanded.size > 0;
  const toggleAll = () => {
    if (anyExpanded) {
      setExpanded(new Set());
    } else {
      setExpanded(new Set(COMPONENT_CATEGORIES.map((c) => c.value)));
    }
  };

  const toggle = (c: ComponentCategory) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c);
      else next.add(c);
      return next;
    });
  };

  // 每类 / 每型的效果数（静态 + 已发布投稿）
  const counts = useMemo(() => {
    const byCat = new Map<string, number>();
    const byType = new Map<string, number>();
    for (const e of effects) {
      byCat.set(e.componentCategory, (byCat.get(e.componentCategory) ?? 0) + 1);
      const key = `${e.componentCategory}|||${e.interactionType}`;
      byType.set(key, (byType.get(key) ?? 0) + 1);
    }
    return { byCat, byType };
  }, [effects]);

  const content = (
    <div className="flex flex-col gap-1 px-3 py-4">
      {TOP_LINKS.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          end={l.end}
          onClick={onClose}
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm transition ${
              isActive
                ? 'bg-neutral-900 font-medium text-white'
                : 'text-neutral-800 hover:bg-neutral-200'
            }`
          }
        >
          {l.label}
        </NavLink>
      ))}

      <div className="my-3 border-t border-neutral-200" />

      <div className="flex items-center justify-between px-3 pb-1">
        <p className="text-xs font-medium text-neutral-600">分类</p>
        <button
          type="button"
          onClick={toggleAll}
          aria-label={anyExpanded ? '折叠全部目录' : '展开全部目录'}
          className="rounded px-1.5 py-0.5 text-xs text-neutral-600 transition hover:bg-neutral-200 hover:text-neutral-900"
        >
          {anyExpanded ? '全部折叠' : '全部展开'}
        </button>
      </div>

      {COMPONENT_CATEGORIES.map((c) => {
        const cat = c.value;
        const isOpen = expanded.has(cat);
        const isActiveCat = activeCategory === cat;
        return (
          <div key={cat}>
            <div
              className={`flex items-center rounded-lg transition ${
                isActiveCat ? 'bg-neutral-200' : 'hover:bg-neutral-200'
              }`}
            >
              <Link
                to={`/category/${encodeURIComponent(cat)}`}
                onClick={onClose}
                className={`min-w-0 flex-1 truncate px-3 py-2 text-sm ${
                  isActiveCat ? 'font-medium text-neutral-900' : 'text-neutral-800'
                }`}
              >
                {cat}
                <span className="ml-1.5 text-xs text-neutral-500">
                  {counts.byCat.get(cat) ?? 0}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => toggle(cat)}
                aria-label={isOpen ? `收起${cat}` : `展开${cat}`}
                aria-expanded={isOpen}
                className="shrink-0 px-2 py-1 text-2xl leading-none text-neutral-700 hover:text-neutral-900"
              >
                <span
                  className={`inline-block transition-transform ${isOpen ? 'rotate-90' : ''}`}
                >
                  ›
                </span>
              </button>
            </div>
            {isOpen && (
              <div className="mb-1 ml-3 mt-0.5 flex flex-col gap-0.5 border-l border-neutral-200 pl-3">
                {VALID_COMBOS[cat].map((t) => {
                  const isActiveType = isActiveCat && activeType === t;
                  return (
                    <Link
                      key={t}
                      to={`/category/${encodeURIComponent(cat)}/${encodeURIComponent(t)}`}
                      onClick={onClose}
                      className={`truncate rounded-md px-2 py-1.5 text-xs transition ${
                        isActiveType
                          ? 'bg-sky-100 font-medium text-sky-700'
                          : 'text-neutral-700 hover:bg-neutral-200 hover:text-neutral-900'
                      }`}
                    >
                      {t}
                      <span className="ml-1.5 text-neutral-500">
                        {counts.byType.get(`${cat}|||${t}`) ?? 0}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* 桌面端：固定侧边栏，独立滚动；折叠时只剩一条窄边 + 展开按钮 */}
      {collapsed ? (
        <aside className="hidden w-12 shrink-0 self-start border-r border-neutral-200 bg-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:items-center lg:py-4">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="展开侧边栏"
            title="展开侧边栏"
            className="rounded-lg p-1 text-4xl leading-none text-neutral-800 hover:bg-neutral-200"
          >
            »
          </button>
        </aside>
      ) : (
        <aside
          className="hidden shrink-0 self-start lg:sticky lg:top-0 lg:flex lg:h-screen"
          style={{ width }}
        >
          <div className="min-w-0 flex-1 overflow-y-auto border-r border-neutral-200 bg-white">
            <div className="flex justify-end px-2 pt-2">
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="收起侧边栏"
                title="收起侧边栏"
                className="rounded-lg p-1 text-4xl leading-none text-neutral-800 hover:bg-neutral-200"
              >
                «
              </button>
            </div>
            {content}
          </div>
          {/* 拖拽手柄：右边缘左右拖动调宽度（180–360px），平时低调、悬停可见 */}
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="拖动调整侧边栏宽度"
            title="拖动调整宽度"
            onPointerDown={startResize}
            data-resize-handle="sidebar"
            className="group w-3 shrink-0 cursor-ew-resize touch-none"
          >
            <div
              className={`mx-auto h-full w-[3px] transition-colors ${
                resizing ? 'bg-neutral-500' : 'bg-transparent group-hover:bg-neutral-400'
              }`}
            />
          </div>
        </aside>
      )}

      {/* 移动端：遮罩 + 抽屉 */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[248px] overflow-y-auto border-r border-neutral-200 bg-white transition-transform duration-200 lg:hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!open}
      >
        {content}
      </aside>
    </>
  );
}
