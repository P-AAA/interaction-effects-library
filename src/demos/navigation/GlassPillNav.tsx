import { useState } from 'react';

/**
 * 毛玻璃导航
 * 半透明毛玻璃胶囊浮在渐变光斑上：backdrop-blur(16px) + 白色 55% 底色，
 * 悬停项 150ms 内提亮到白色 80%，选中项为纯白底
 */
const ITEMS = ['首页', '发现', '消息', '我的'];

export default function GlassPillNav() {
  const [active, setActive] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex h-24 w-80 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-200 via-violet-200 to-rose-200">
        <div className="absolute -top-6 -left-4 h-16 w-16 rounded-full bg-white/60 blur-xl" />
        <div className="absolute -right-2 -bottom-4 h-20 w-20 rounded-full bg-sky-400/40 blur-xl" />
        <nav className="relative flex gap-1 rounded-full border border-white/60 bg-white/55 p-1 shadow-lg backdrop-blur-[16px]">
          {ITEMS.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-150 ${
                active === i
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-600 hover:bg-white/80 hover:text-neutral-900'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
      <p className="text-xs text-neutral-500">backdrop-blur 16px 毛玻璃 · 悬停 150ms 提亮</p>
    </div>
  );
}
