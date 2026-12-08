import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link, NavLink, useLocation, useMatch } from 'react-router-dom';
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

/** 侧边栏图标：内联 SVG 手写，stroke 风格（与顶栏汉堡图标一致），不用 emoji / 图标库 */
function SidebarSvg({ children }: { children: ReactNode }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {children}
    </svg>
  );
}

/** 顶部 5 个入口的图标：首页（房子）、我的收藏（星星）、投稿（上传）、投稿管理（审核夹）、数据分析（柱状图） */
const TOP_LINK_ICONS: Record<string, ReactNode> = {
  '/': (
    <SidebarSvg>
      <path d="M4 11l8-7 8 7" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </SidebarSvg>
  ),
  '/favorites': (
    <SidebarSvg>
      <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />
    </SidebarSvg>
  ),
  '/submit': (
    <SidebarSvg>
      <path d="M12 15V4" />
      <path d="M7 8.5L12 3.5l5 5" />
      <path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
    </SidebarSvg>
  ),
  '/manage': (
    <SidebarSvg>
      <rect x="6" y="4" width="12" height="17" rx="2" />
      <path d="M9 4.5h6" />
      <path d="M9 13.5l2 2 4-4.5" />
    </SidebarSvg>
  ),
  '/analytics': (
    <SidebarSvg>
      <path d="M4 20h16" />
      <path d="M7 16v-5" />
      <path d="M12 16V6" />
      <path d="M17 16v-3" />
    </SidebarSvg>
  ),
};

/** 8 个一级分类的图标：按钮（药丸按钮）、开关（拨动开关）、卡片（叠放卡片）、
 * 导航（指南针）、输入（表单）、覆盖层（前后窗口）、加载（环形箭头）、手势（四向拖动） */
const CATEGORY_ICONS: Record<ComponentCategory, ReactNode> = {
  按钮与触发器: (
    <SidebarSvg>
      <rect x="3" y="8" width="18" height="9" rx="4.5" />
      <circle cx="12" cy="12.5" r="1.5" fill="currentColor" stroke="none" />
    </SidebarSvg>
  ),
  开关与选择器: (
    <SidebarSvg>
      <rect x="3" y="8" width="18" height="9" rx="4.5" />
      <circle cx="16" cy="12.5" r="2.8" />
    </SidebarSvg>
  ),
  卡片与容器: (
    <SidebarSvg>
      <rect x="4" y="5" width="14" height="12" rx="2" />
      <path d="M8 19h10a2 2 0 0 0 2-2V8" />
    </SidebarSvg>
  ),
  导航与标签: (
    <SidebarSvg>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" />
    </SidebarSvg>
  ),
  输入与表单: (
    <SidebarSvg>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 10h8" />
      <path d="M7 14h4" />
      <path d="M13.5 13v3.5" />
    </SidebarSvg>
  ),
  覆盖层: (
    <SidebarSvg>
      <rect x="3" y="4" width="15" height="13" rx="2" />
      <rect x="8" y="9" width="13" height="9" rx="1.5" />
    </SidebarSvg>
  ),
  加载与反馈: (
    <SidebarSvg>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 3v4.5h-4.5" />
    </SidebarSvg>
  ),
  手势与拖拽: (
    <SidebarSvg>
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <path d="M9 6l3-3 3 3" />
      <path d="M9 18l3 3 3-3" />
      <path d="M6 9l-3 3 3 3" />
      <path d="M18 9l3 3-3 3" />
    </SidebarSvg>
  ),
};

const TOP_LINKS = [
  { to: '/', label: '首页', end: true },
  { to: '/favorites', label: '我的收藏', end: false },
  { to: '/submit', label: '投稿', end: false },
  { to: '/manage', label: '投稿管理', end: false },
  { to: '/analytics', label: '数据分析', end: false },
] as const;

function isComponentCategory(value: string | undefined): value is ComponentCategory {
  return (
    value !== undefined &&
    (COMPONENT_CATEGORIES.map((c) => c.value) as string[]).includes(value)
  );
}

/**
 * 行内弹簧高亮块：白色圆角块 + 1px 描边 + 柔和阴影。
 * layoutId 共享元素动画，spring(stiffness: 500, damping: 32)，约 220ms 滑到目标行。
 * 每个容器（展开层 / 折叠图标轨 / 移动端抽屉）用不同的 layoutId，
 * 因为展开层与图标轨在交叉淡入淡出期间同时挂载。absolute inset-0 z-0 在行内最底层，
 * pointer-events-none，不挡 chevron 等按钮的点击；文字包在 relative z-10 里。
 */
function RowHighlight({ layoutId }: { layoutId: string }) {
  return (
    <motion.div
      layoutId={layoutId}
      className="pointer-events-none absolute inset-0 z-0 rounded-lg bg-white shadow-sm ring-1 ring-neutral-200"
      transition={{ type: 'spring', stiffness: 500, damping: 32 }}
    />
  );
}

/**
 * 左侧边栏目录：
 * - 桌面端：宽 248px、白色背景、右边框、独立滚动，随页面固定；
 *   折叠/展开是单根 aside 的宽度过渡（300ms ease-in-out），两层内容交叉淡入淡出；
 *   拖拽调宽时去掉过渡、宽度实时跟手。
 * - 导航行高亮：白色高亮块用 layoutId 在行之间弹簧滑动；悬停哪行滑到哪行，
 *   鼠标离开侧边栏滑回选中项；选中项文字加粗。各行自身不再带 hover 背景。
 * - 折叠成窄边时，悬停图标在图标右侧弹出深色文字标签（fixed 定位，不被裁剪）。
 * - 移动端：收成抽屉，汉堡按钮打开，点链接后自动收起。
 * 内容顺序：首页 / 我的收藏 / 投稿 / 投稿管理 / 数据分析，分隔线，8 个一级分类（可折叠），
 * 二级只用 VALID_COMBOS 矩阵里的合法组合；当前路由对应的一级/二级高亮，
 * 当前一级分组按路由自动展开；每项后带该分类的效果数。
 * 折叠成窄边时只显示图标（图标可点，进对应页面/分类），展开后显示图标 + 文字。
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
  const { pathname } = useLocation();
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

  /**
   * 选中项 id（由路由决定）：
   * - 分类/二级页：对应分类或二级项；二级行没渲染（所属分类被手动收起）时退到一级分类行；
   * - 首页/收藏/投稿/数据分析：对应入口；其它页（效果详情等）没有选中项。
   */
  const selectedId = useMemo<string | null>(() => {
    if (activeCategory) {
      const validType =
        activeType &&
        (VALID_COMBOS[activeCategory] as string[]).includes(activeType)
          ? activeType
          : undefined;
      if (validType && expanded.has(activeCategory)) {
        return `type:${activeCategory}|||${validType}`;
      }
      return `cat:${activeCategory}`;
    }
    if (pathname === '/') return 'top:/';
    if (pathname === '/favorites') return 'top:/favorites';
    if (pathname === '/submit') return 'top:/submit';
    if (pathname === '/manage') return 'top:/manage';
    if (pathname === '/analytics') return 'top:/analytics';
    return null;
  }, [activeCategory, activeType, expanded, pathname]);

  // 悬停高亮：行 onMouseEnter 设置，侧边栏内容区 onMouseLeave 清空；
  // 高亮目标 = 悬停项，没有悬停时回到选中项。
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const targetId = hoveredId ?? selectedId;

  // 折叠态悬浮标签：fixed 定位，渲染在 aside 外面，不被 overflow-hidden 裁掉
  const [railTip, setRailTip] = useState<{ label: string; top: number; left: number } | null>(
    null,
  );
  const showRailTip = (e: React.MouseEvent, label: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRailTip({ label, top: rect.top + rect.height / 2, left: rect.right + 8 });
  };
  // 展开后悬浮标签一定消失
  useEffect(() => {
    if (!collapsed) setRailTip(null);
  }, [collapsed]);

  /** 展开态内容（桌面端展开层与移动端抽屉共用，各用自己的 layoutId） */
  const renderContent = (layoutId: string) => (
    <div className="flex flex-col gap-1 px-3 py-4" onMouseLeave={() => setHoveredId(null)}>
      {TOP_LINKS.map((l) => {
        const rowId = `top:${l.to}`;
        const isSelected = selectedId === rowId;
        return (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            onClick={onClose}
            onMouseEnter={() => setHoveredId(rowId)}
            className={`relative rounded-lg px-3 py-2 text-sm ${
              isSelected ? 'font-bold text-neutral-900' : 'text-neutral-800'
            }`}
          >
            {targetId === rowId && <RowHighlight layoutId={layoutId} />}
            <span className="relative z-10 flex items-center gap-2.5">
              {TOP_LINK_ICONS[l.to]}
              <span className="truncate">{l.label}</span>
            </span>
          </NavLink>
        );
      })}

      <div className="my-3 border-t border-neutral-200" />

      <div
        className="flex items-center justify-between px-3 pb-1"
        onMouseEnter={() => setHoveredId(null)}
      >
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
        const catId = `cat:${cat}`;
        const isOpen = expanded.has(cat);
        const isSelected = selectedId === catId;
        return (
          <div key={cat}>
            <div
              className="relative flex items-center rounded-lg"
              onMouseEnter={() => setHoveredId(catId)}
            >
              {targetId === catId && <RowHighlight layoutId={layoutId} />}
              <Link
                to={`/category/${encodeURIComponent(cat)}`}
                onClick={onClose}
                className={`relative z-10 flex min-w-0 flex-1 items-center gap-2 px-3 py-2 text-sm ${
                  isSelected ? 'font-bold text-neutral-900' : 'text-neutral-800'
                }`}
              >
                {CATEGORY_ICONS[cat]}
                <span className="min-w-0 truncate">{cat}</span>
                <span className="shrink-0 text-xs text-neutral-500">
                  {counts.byCat.get(cat) ?? 0}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => toggle(cat)}
                aria-label={isOpen ? `收起${cat}` : `展开${cat}`}
                aria-expanded={isOpen}
                className="relative z-10 shrink-0 px-2 py-1 text-2xl leading-none text-neutral-700 hover:text-neutral-900"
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
                  const typeId = `type:${cat}|||${t}`;
                  const isTypeSelected = selectedId === typeId;
                  return (
                    <Link
                      key={t}
                      to={`/category/${encodeURIComponent(cat)}/${encodeURIComponent(t)}`}
                      onClick={onClose}
                      onMouseEnter={() => setHoveredId(typeId)}
                      className={`relative truncate rounded-md px-2 py-1.5 text-xs ${
                        isTypeSelected
                          ? 'font-bold text-sky-700'
                          : 'text-neutral-700 hover:text-neutral-900'
                      }`}
                    >
                      {targetId === typeId && <RowHighlight layoutId={layoutId} />}
                      <span className="relative z-10">
                        {t}
                        <span className="ml-1.5 text-neutral-500">
                          {counts.byType.get(`${cat}|||${t}`) ?? 0}
                        </span>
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

  /** 折叠态图标轨：只显示图标，每个图标可点（进对应页面/分类）；悬停图标弹深色文字标签 */
  const renderRail = (layoutId: string) => (
    <div
      className="flex flex-col items-center gap-1 px-1 py-2"
      onMouseLeave={() => {
        setHoveredId(null);
        setRailTip(null);
      }}
    >
      {TOP_LINKS.map((l) => {
        const rowId = `top:${l.to}`;
        return (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            onClick={() => {
              onClose();
              setRailTip(null);
            }}
            aria-label={l.label}
            onMouseEnter={(e) => {
              setHoveredId(rowId);
              showRailTip(e, l.label);
            }}
            onMouseLeave={() => setRailTip(null)}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-neutral-800"
          >
            {targetId === rowId && <RowHighlight layoutId={layoutId} />}
            <span className="relative z-10 flex items-center justify-center">
              {TOP_LINK_ICONS[l.to]}
            </span>
          </NavLink>
        );
      })}
      <div className="my-2 w-6 border-t border-neutral-200" />
      {COMPONENT_CATEGORIES.map((c) => {
        const cat = c.value;
        const rowId = `cat:${cat}`;
        return (
          <Link
            key={cat}
            to={`/category/${encodeURIComponent(cat)}`}
            onClick={() => {
              onClose();
              setRailTip(null);
            }}
            aria-label={cat}
            onMouseEnter={(e) => {
              setHoveredId(rowId);
              showRailTip(e, cat);
            }}
            onMouseLeave={() => setRailTip(null)}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-neutral-800"
          >
            {targetId === rowId && <RowHighlight layoutId={layoutId} />}
            <span className="relative z-10 flex items-center justify-center">
              {CATEGORY_ICONS[cat]}
            </span>
          </Link>
        );
      })}
    </div>
  );

  return (
    <>
      {/* 桌面端：单根 aside，宽度 300ms 过渡；展开态与图标轨两层交叉淡入淡出 */}
      <div className="hidden shrink-0 self-start lg:sticky lg:top-0 lg:flex lg:h-screen">
        <aside
          className={`overflow-hidden border-r border-neutral-200 bg-white ${
            resizing
              ? 'transition-none'
              : 'transition-[width] duration-300 ease-in-out'
          }`}
          style={{ width: collapsed ? 48 : width }}
        >
          <div className="relative h-full overflow-hidden">
            {/* 展开态：内容宽度固定，避免折叠过程中文字换行跳动；由 aside 裁剪 */}
            <div
              className={`absolute inset-0 overflow-hidden transition-opacity duration-300 ${
                collapsed ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
            >
              <div className="h-full overflow-y-auto" style={{ width }}>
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
                {renderContent('sidebar-highlight-expanded')}
              </div>
            </div>
            {/* 折叠态图标轨 */}
            <div
              className={`absolute inset-0 overflow-y-auto transition-opacity duration-300 ${
                collapsed ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
              onScroll={() => setRailTip(null)}
            >
              <div className="flex justify-center px-1 pt-2">
                <button
                  type="button"
                  onClick={onToggleCollapse}
                  aria-label="展开侧边栏"
                  title="展开侧边栏"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-3xl leading-none text-neutral-800 hover:bg-neutral-200"
                >
                  »
                </button>
              </div>
              {renderRail('sidebar-highlight-rail')}
            </div>
          </div>
        </aside>
        {/* 拖拽手柄：右边缘左右拖动调宽度（180–360px），平时低调、悬停可见；折叠时隐藏 */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="拖动调整侧边栏宽度"
          title="拖动调整宽度"
          onPointerDown={startResize}
          data-resize-handle="sidebar"
          className={`group w-3 shrink-0 cursor-ew-resize touch-none ${
            collapsed ? 'invisible pointer-events-none' : ''
          }`}
        >
          <div
            className={`mx-auto h-full w-[3px] transition-colors ${
              resizing ? 'bg-neutral-500' : 'bg-transparent group-hover:bg-neutral-400'
            }`}
          />
        </div>
      </div>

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
        {renderContent('sidebar-highlight-mobile')}
      </aside>

      {/* 折叠态悬浮标签：fixed 定位在图标右侧，渲染在 aside 外面，不被裁剪 */}
      {railTip && (
        <motion.div
          className="pointer-events-none fixed z-[60] whitespace-nowrap rounded-md bg-neutral-900 px-2 py-1 text-xs text-white shadow-lg"
          style={{ top: railTip.top, left: railTip.left }}
          initial={{ opacity: 0, y: '-50%' }}
          animate={{ opacity: 1, y: '-50%' }}
          transition={{ duration: 0.15 }}
        >
          {railTip.label}
        </motion.div>
      )}
    </>
  );
}
