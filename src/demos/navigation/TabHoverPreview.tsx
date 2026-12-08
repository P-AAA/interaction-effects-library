import { useState } from 'react';

/**
 * 标签页悬浮预览
 * 悬停标签 200ms 后上方浮出预览卡片：从下方 6px 上浮淡入，
 * 显示该频道的标题与简介；移开后 150ms 淡出
 */
const TABS = [
  { label: '推荐', title: '今日推荐', desc: '12 篇热门文章 · 3 个新视频' },
  { label: '视频', title: '视频频道', desc: '48 个新上传 · 最长 42 分钟' },
  { label: '文章', title: '文章频道', desc: '深度专栏更新 · 每周三、五' },
  { label: '直播', title: '正在直播', desc: '2 场进行中 · 1.2 万人观看' },
];

export default function TabHoverPreview() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-1 rounded-full bg-neutral-100 p-1">
        {TABS.map((tab, i) => (
          <div key={tab.label} className="relative">
            <button
              type="button"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
                active === i ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {tab.label}
            </button>
            <div
              className={`pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-44 -translate-x-1/2 rounded-xl bg-neutral-900 p-3 text-left text-white shadow-xl transition-all duration-200 ${
                hover === i ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'
              }`}
              style={{ transitionDelay: hover === i ? '200ms' : '0ms' }}
            >
              <p className="text-xs font-semibold">{tab.title}</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-neutral-300">{tab.desc}</p>
              <span className="absolute top-full left-1/2 -ml-1.5 border-[6px] border-transparent border-t-neutral-900" />
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-neutral-500">悬停标签 200ms 后浮出预览卡片 · 当前：{TABS[active].label}</p>
    </div>
  );
}
