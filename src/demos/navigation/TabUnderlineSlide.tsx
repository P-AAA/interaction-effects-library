import { useState } from 'react';
import { motion } from 'framer-motion';

const TABS = ['推荐', '视频', '文章', '直播'];

/**
 * 标签下划线滑动
 * 点击标签后 3px 下划线以 spring(stiffness:500, damping:35)
 * 在 220ms 内滑到新标签下方并贴合其宽度
 */
export default function TabUnderlineSlide() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-1 border-b border-neutral-200">
        {TABS.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setActive(i)}
            className={
              'relative px-4 pb-2.5 pt-1 text-sm transition-colors ' +
              (active === i ? 'font-semibold text-neutral-900' : 'text-neutral-500 hover:text-neutral-900')
            }
          >
            {t}
            {active === i && (
              <motion.span
                layoutId="tab-underline"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                className="absolute inset-x-2 -bottom-px h-[3px] rounded-full bg-sky-500"
              />
            )}
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">当前标签：{TABS[active]} · 下划线滑动跟随</p>
    </div>
  );
}
