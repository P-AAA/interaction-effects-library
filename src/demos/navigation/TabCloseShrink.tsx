import { useState } from 'react';

/**
 * 标签页关闭动画
 * 点击 × 后标签在 300ms 内宽度收至 0、透明度降为 0 并淡出，
 * 动画结束后再从列表移除；点“恢复”可把全部标签加回来
 */
const ALL = ['首页', '工作台', '草稿箱', '设置', '收藏'];

export default function TabCloseShrink() {
  const [tabs, setTabs] = useState(ALL);
  const [closing, setClosing] = useState<string | null>(null);
  const [active, setActive] = useState('首页');

  const close = (label: string) => {
    if (closing) return;
    setClosing(label);
    window.setTimeout(() => {
      setTabs((prev) => prev.filter((t) => t !== label));
      setClosing(null);
      if (active === label) setActive((prev) => (prev === label ? '首页' : prev));
    }, 300);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex max-w-md flex-wrap items-center gap-1 rounded-xl bg-neutral-100 p-1.5">
        {tabs.map((label) => (
          <span
            key={label}
            className={`flex items-center overflow-hidden rounded-lg bg-white text-sm whitespace-nowrap shadow-sm transition-all duration-300 ease-in-out ${
              closing === label ? 'max-w-0 px-0 opacity-0' : 'max-w-40 px-3 py-1.5 opacity-100'
            }`}
          >
            <button
              type="button"
              onClick={() => setActive(label)}
              className={`mr-1.5 ${active === label ? 'font-semibold text-neutral-900' : 'text-neutral-500'}`}
            >
              {label}
            </button>
            <button
              type="button"
              aria-label={`关闭 ${label}`}
              onClick={() => close(label)}
              className="text-neutral-400 hover:text-neutral-900"
            >
              ×
            </button>
          </span>
        ))}
        {tabs.length < ALL.length && (
          <button
            type="button"
            onClick={() => setTabs(ALL)}
            className="rounded-lg px-3 py-1.5 text-sm text-sky-600 hover:bg-white"
          >
            ＋ 恢复
          </button>
        )}
      </div>
      <p className="text-xs text-neutral-500">点 × 标签 300ms 收缩淡出后移除 · 当前：{active}</p>
    </div>
  );
}
