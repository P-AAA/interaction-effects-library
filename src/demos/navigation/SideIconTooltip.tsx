import { useState } from 'react';

/**
 * 侧边图标提示导航
 * 悬停图标轨上的图标时，提示气泡在 200ms 内从左侧 8px 处滑入并淡入，
 * 图标本身放大 1.1 倍并变深；离开后反向收回
 */
const ITEMS = [
  { icon: '⌂', label: '首页' },
  { icon: '▦', label: '工作台' },
  { icon: '✎', label: '草稿箱' },
  { icon: '⚙', label: '设置' },
];

export default function SideIconTooltip() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-4">
        <nav className="flex flex-col gap-1 rounded-2xl bg-neutral-900 p-2">
          {ITEMS.map((item, i) => (
            <div key={item.label} className="relative">
              <button
                type="button"
                aria-label={item.label}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onClick={() => setActive(i)}
                className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg transition-all duration-200 ${
                  active === i
                    ? 'scale-110 bg-white text-neutral-900'
                    : 'text-neutral-400 hover:scale-110 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.icon}
              </button>
              <span
                className={`pointer-events-none absolute top-1/2 left-full z-10 ml-3 -translate-y-1/2 rounded-lg bg-neutral-900 px-2.5 py-1.5 text-xs whitespace-nowrap text-white shadow-lg transition-all duration-200 ${
                  hover === i ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                }`}
              >
                {item.label}
              </span>
            </div>
          ))}
        </nav>
        <p className="w-24 text-sm text-neutral-600">当前：{ITEMS[active].label}</p>
      </div>
      <p className="text-xs text-neutral-500">悬停图标，提示气泡从左侧滑入 · 200ms</p>
    </div>
  );
}
