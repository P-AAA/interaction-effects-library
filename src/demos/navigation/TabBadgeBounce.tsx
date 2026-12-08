import { useState } from 'react';

/**
 * 角标弹跳导航
 * 点“新消息”后红色角标数字 +1，同时以 300ms 回弹曲线做一次放大 1.4 倍再回落的弹跳；
 * 点击“消息”标签清除角标
 */
const TABS = ['首页', '发现', '消息', '我的'];

export default function TabBadgeBounce() {
  const [active, setActive] = useState(0);
  const [count, setCount] = useState(3);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <style>{`.badge-pop { animation: badge-pop-anim 300ms cubic-bezier(0.34,1.56,0.64,1); } @keyframes badge-pop-anim { 0% { transform: scale(1); } 40% { transform: scale(1.4); } 100% { transform: scale(1); } }`}</style>
      <div className="flex gap-1 rounded-full bg-neutral-100 p-1">
        {TABS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setActive(i);
              if (label === '消息') setCount(0);
            }}
            className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
              active === i ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            {label}
            {label === '消息' && count > 0 && (
              <span
                key={count}
                className="badge-pop absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white"
              >
                {count}
              </span>
            )}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-neutral-700 shadow-sm ring-1 ring-neutral-200 transition-transform duration-150 active:scale-95"
      >
        ＋ 模拟一条新消息
      </button>
      <p className="text-xs text-neutral-500">角标 +1 时 300ms 弹跳放大 1.4 倍 · 点“消息”清除</p>
    </div>
  );
}
