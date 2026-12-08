import { useState } from 'react';

const LINKS = ['首页', '产品', '定价', '关于'];

/**
 * 顶部导航收缩
 * 容器滚动超过 40px 后导航高度从 56px 收至 40px，标志同步缩小
 */
export default function NavbarShrink() {
  const [shrunk, setShrunk] = useState(false);
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white">
      <header
        className={
          'flex shrink-0 items-center justify-between bg-neutral-900 px-4 text-white transition-all duration-300 ' +
          (shrunk ? 'h-10' : 'h-14')
        }
      >
        <span className={'font-bold transition-all duration-300 ' + (shrunk ? 'text-sm' : 'text-lg')}>◆ 导航</span>
        <nav className="flex gap-4">
          {LINKS.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setActive(i)}
              className={'text-xs transition-colors ' + (active === i ? 'text-white underline' : 'text-neutral-400 hover:text-white')}
            >
              {t}
            </button>
          ))}
        </nav>
      </header>
      <div
        className="flex-1 overflow-y-auto p-4 text-sm leading-7 text-neutral-600"
        onScroll={(e) => setShrunk(e.currentTarget.scrollTop > 40)}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i}>向下滚动，顶部导航会收缩变矮（第 {i + 1} 行内容）。</p>
        ))}
      </div>
    </div>
  );
}
