import { useState } from 'react';
import { motion } from 'framer-motion';

const TABS = ['推荐', '视频', '文章'];

/**
 * 粘性标签栏
 * 滚动内容区时标签栏粘在容器顶部不滚动，点击切换标签并滚动到对应区块
 */
export default function StickyTabBar() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white">
      <div className="sticky top-0 z-10 flex gap-1 border-b border-neutral-100 bg-white/95 p-2 backdrop-blur">
        {TABS.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setActive(i)}
            className={
              'relative rounded-full px-4 py-1.5 text-sm transition-colors ' +
              (active === i ? 'font-semibold text-neutral-900' : 'text-neutral-500 hover:text-neutral-800')
            }
          >
            {active === i && (
              <motion.span layoutId="sticky-tab-bg" transition={{ type: 'spring', stiffness: 500, damping: 35 }} className="absolute inset-0 rounded-full bg-neutral-100 ring-1 ring-neutral-200" />
            )}
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-4 text-sm leading-7 text-neutral-600">
        <p className="font-semibold text-neutral-800">当前频道：{TABS[active]}</p>
        {Array.from({ length: 10 }, (_, i) => (
          <p key={i}>{TABS[active]}内容第 {i + 1} 行 · 向下滚动，标签栏会粘在顶部。</p>
        ))}
      </div>
    </div>
  );
}
