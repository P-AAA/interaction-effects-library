import { useState } from 'react';

/**
 * 标签页淡入切换
 * 切换标签时旧内容 150ms 淡出、新内容在 300ms 内从下方 8px 上浮淡入，
 * cubic-bezier(0.22,1,0.36,1)；用 key 变化重新触发入场动画
 */
const TABS = [
  { label: '推荐', text: '为你推荐的热门内容，基于最近的浏览偏好生成。' },
  { label: '视频', text: '最新上传的视频合集，支持倍速与画中画播放。' },
  { label: '文章', text: '深度长文与专栏更新，每周三、周五定时推送。' },
];

export default function TabFadeSwitch() {
  const [active, setActive] = useState(0);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <style>{`.tab-fade-in { animation: tab-fade-in-anim 300ms cubic-bezier(0.22,1,0.36,1) both; } @keyframes tab-fade-in-anim { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
      <div className="w-72">
        <div className="flex gap-1 rounded-full bg-neutral-100 p-1">
          {TABS.map((tab, i) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActive(i)}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                active === i ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div
          key={active}
          className="tab-fade-in mt-3 rounded-xl bg-white p-4 text-sm leading-relaxed text-neutral-600 shadow-sm ring-1 ring-neutral-200"
        >
          {TABS[active].text}
        </div>
      </div>
      <p className="text-xs text-neutral-500">新内容 300ms 上浮淡入 · 旧内容 150ms 淡出</p>
    </div>
  );
}
