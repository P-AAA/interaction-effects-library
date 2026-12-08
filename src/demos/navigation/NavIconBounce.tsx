import { useState } from 'react';

/**
 * 导航图标弹跳
 * 悬停导航项时图标在 400ms 内做一次弹跳：上跳 6px 后回落，
 * 带一次小幅二次回弹；离开后图标恢复静止
 */
const ITEMS = [
  { icon: '⌂', label: '首页' },
  { icon: '▦', label: '发现' },
  { icon: '✉', label: '消息' },
  { icon: '◉', label: '我的' },
];

export default function NavIconBounce() {
  const [active, setActive] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <style>{`.nav-bounce-btn:hover .nav-bounce-ic { animation: nav-bounce-anim 400ms cubic-bezier(0.34,1.56,0.64,1); } @keyframes nav-bounce-anim { 0% { transform: translateY(0); } 40% { transform: translateY(-6px); } 70% { transform: translateY(1px); } 100% { transform: translateY(0); } }`}</style>
      <nav className="flex gap-1 rounded-full bg-neutral-900 p-1.5">
        {ITEMS.map((item, i) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setActive(i)}
            className={`nav-bounce-btn flex w-20 flex-col items-center gap-1 rounded-full px-2 py-2.5 text-xs font-medium transition-colors duration-200 ${
              active === i ? 'bg-white text-neutral-900' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <span className="nav-bounce-ic block text-lg leading-none">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <p className="text-xs text-neutral-500">悬停图标 400ms 弹跳一次 · 当前：{ITEMS[active].label}</p>
    </div>
  );
}
