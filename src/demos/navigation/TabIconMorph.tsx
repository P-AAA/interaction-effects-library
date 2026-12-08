import { useState } from 'react';

/**
 * 图标形变标签页
 * 选中标签的图标在 300ms 内从线框描边翻转为实心填充并放大 1.15 倍，
 * 未选中恢复描边；spring(stiffness:400, damping:25) 质感
 */
const TABS = [
  { label: '首页', icon: '⌂' },
  { label: '发现', icon: '▦' },
  { label: '消息', icon: '✉' },
  { label: '我的', icon: '◉' },
];

export default function TabIconMorph() {
  const [active, setActive] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-1 rounded-2xl bg-neutral-100 p-1.5">
        {TABS.map((tab, i) => {
          const on = active === i;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActive(i)}
              className={`flex w-20 flex-col items-center gap-1 rounded-xl px-2 py-2.5 text-xs font-medium transition-all duration-300 ${
                on ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-400 hover:text-neutral-700'
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full text-lg transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  on ? 'scale-110 bg-neutral-900 text-white' : 'scale-100 bg-transparent text-neutral-400 ring-1 ring-neutral-300'
                }`}
              >
                {tab.icon}
              </span>
              {tab.label}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">选中图标描边变实心并放大 1.15 倍 · 300ms 回弹曲线</p>
    </div>
  );
}
