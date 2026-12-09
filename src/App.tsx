import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';

/** 路由按需加载：首屏只下载 App 壳 + 侧边栏，各页面 chunk 点到才下载 */
const HomePage = lazy(() => import('./pages/HomePage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const EffectPage = lazy(() => import('./pages/EffectPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'));
const SubmitPage = lazy(() => import('./pages/SubmitPage'));
const ManagePage = lazy(() => import('./pages/ManagePage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/** 桌面端侧边栏折叠状态（localStorage 持久化，下次打开保持） */
const SIDEBAR_COLLAPSED_KEY = 'ixlib-sidebar-collapsed';

/** 桌面端侧边栏宽度（localStorage 持久化；180–360px，默认 248px） */
const SIDEBAR_WIDTH_KEY = 'ixlib-sidebar-width';
const SIDEBAR_WIDTH_MIN = 180;
const SIDEBAR_WIDTH_MAX = 360;
const SIDEBAR_WIDTH_DEFAULT = 248;

function readSidebarCollapsed(): boolean {
  try {
    return window.localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
}

function readSidebarWidth(): number {
  try {
    const raw = window.localStorage.getItem(SIDEBAR_WIDTH_KEY);
    // 没存过时直接回默认值；Number(null) 是 0，会被 clamp 成最小值 180，不能这么算
    if (raw === null || raw === '') return SIDEBAR_WIDTH_DEFAULT;
    const v = Number(raw);
    if (Number.isFinite(v)) {
      return Math.min(SIDEBAR_WIDTH_MAX, Math.max(SIDEBAR_WIDTH_MIN, v));
    }
  } catch {
    // 存储不可用时用默认值
  }
  return SIDEBAR_WIDTH_DEFAULT;
}

/** 布局：左侧边栏目录 + 右侧主内容区；移动端侧边栏收成抽屉 */
export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(readSidebarCollapsed);
  const [sidebarWidth, setSidebarWidth] = useState<number>(readSidebarWidth);
  const { pathname } = useLocation();

  // 拖拽调宽：clamp 到 180–360px 并持久化
  const handleSidebarWidthChange = useCallback((w: number) => {
    const next = Math.min(SIDEBAR_WIDTH_MAX, Math.max(SIDEBAR_WIDTH_MIN, w));
    setSidebarWidth(next);
    try {
      window.localStorage.setItem(SIDEBAR_WIDTH_KEY, String(next));
    } catch {
      // 存储不可用时只改本次状态
    }
  }, []);

  // 路由变化后自动收起移动端抽屉
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const toggleSidebarCollapsed = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, next ? '1' : '0');
      } catch {
        // 存储不可用时只改本次状态
      }
      return next;
    });
  };

  return (
    <div
      className="flex min-h-screen"
      style={{ '--sidebar-offset': `${(sidebarCollapsed ? 48 : sidebarWidth) + 12}px` } as React.CSSProperties}
    >
      <Sidebar
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebarCollapsed}
        width={sidebarWidth}
        onWidthChange={handleSidebarWidthChange}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white">
          <div className="flex items-center gap-2 px-4 py-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="打开目录"
              className="rounded-lg p-2 text-neutral-600 hover:bg-neutral-100 lg:hidden"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="3" y1="5.5" x2="17" y2="5.5" />
                <line x1="3" y1="10" x2="17" y2="10" />
                <line x1="3" y1="14.5" x2="17" y2="14.5" />
              </svg>
            </button>
            <Link to="/" className="text-lg font-bold tracking-tight">
              交互设计案例库
              <span className="ml-2 text-xs font-normal text-neutral-400">
                Interaction Effects Library
              </span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
          <ScrollToTop />
          <Suspense
            fallback={
              <div className="rounded-xl bg-white p-8 text-center ring-1 ring-neutral-200">
                <p className="text-sm text-neutral-500">正在加载…</p>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/category/:componentCategory" element={<CategoryPage />} />
              <Route
                path="/category/:componentCategory/:interactionType"
                element={<CategoryPage />}
              />
              <Route path="/effect/:id" element={<EffectPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/submit" element={<SubmitPage />} />
              <Route path="/manage" element={<ManagePage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route
                path="*"
                element={
                  <div className="rounded-xl bg-white p-8 text-center ring-1 ring-neutral-200">
                    <p className="text-sm text-neutral-500">页面不存在。</p>
                    <Link to="/" className="mt-3 inline-block text-sm text-sky-600 hover:underline">
                      回首页
                    </Link>
                  </div>
                }
              />
            </Routes>
          </Suspense>
        </main>

        <footer className="border-t border-neutral-200 py-6 text-center text-xs text-neutral-400">
          <p>交互设计案例库 · 每个效果均可运行、可复制 · React 18 + Vite + Tailwind CSS</p>
          <p className="mt-1">本站仅供学习交流与收藏，禁止商用；效果版权归原作者所有，如有侵权请联系下架。</p>
        </footer>
      </div>
    </div>
  );
}
