import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import EffectPage from './pages/EffectPage';
import FavoritesPage from './pages/FavoritesPage';
import SubmitPage from './pages/SubmitPage';
import { COMPONENT_CATEGORIES } from './data/effects';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pt-4">
          <Link to="/" className="text-lg font-bold tracking-tight">
            交互设计案例库
            <span className="ml-2 text-xs font-normal text-neutral-400">
              Interaction Effects Library
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-neutral-500 hover:text-neutral-900">
              全部效果
            </Link>
            <Link to="/favorites" className="text-sm text-neutral-500 hover:text-neutral-900">
              我的收藏
            </Link>
            <Link to="/submit" className="text-sm text-neutral-500 hover:text-neutral-900">
              投稿
            </Link>
          </div>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-3 pt-3 text-xs">
          {COMPONENT_CATEGORIES.map((c) => (
            <Link
              key={c.value}
              to={`/category/${encodeURIComponent(c.value)}`}
              className="whitespace-nowrap rounded-full bg-neutral-100 px-2.5 py-1 text-neutral-600 ring-1 ring-neutral-200 hover:bg-neutral-200"
            >
              {c.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        <ScrollToTop />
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
      </main>

      <footer className="border-t border-neutral-200 py-6 text-center text-xs text-neutral-400">
        <p>交互设计案例库 · 每个效果均可运行、可复制 · React 18 + Vite + Tailwind CSS</p>
        <p className="mt-1">本站仅供学习交流与收藏，禁止商用；效果版权归原作者所有，如有侵权请联系下架。</p>
      </footer>
    </div>
  );
}
