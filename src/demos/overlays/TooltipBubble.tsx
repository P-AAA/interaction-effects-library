import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 气泡提示
 * 悬停触发，气泡 160ms 内从下方 6px + 透明度 0 上浮出现，
 * 带小三角箭头，离开后 120ms 淡出
 */
const TIPS = [
  { label: '保存', tip: '保存当前修改到草稿' },
  { label: '分享', tip: '复制链接，分享给同事' },
  { label: '删除', tip: '删除后可在回收站恢复' },
];

export default function TooltipBubble() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div className="flex items-center gap-3">
        {TIPS.map((item, i) => (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
          >
            <button
              type="button"
              className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 shadow-sm outline-none hover:border-neutral-300 focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              {item.label}
            </button>
            <AnimatePresence>
              {active === i && (
                <motion.div
                  className="absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-neutral-900 px-2.5 py-1.5 text-xs text-white shadow-lg"
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  {item.tip}
                  <span className="absolute left-1/2 top-full -translate-x-1/2 border-[6px] border-transparent border-t-neutral-900" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <p className="absolute bottom-3 text-xs text-neutral-400">
        悬停按钮，气泡从下方 6px 上浮出现
      </p>
    </div>
  );
}
