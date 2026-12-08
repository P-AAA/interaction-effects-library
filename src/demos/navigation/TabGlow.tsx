import { useState } from 'react';
import { motion } from 'framer-motion';

const TABS = ['首页', '发现', '消息', '我的'];

/**
 * 标签页光效
 * 选中标签后光晕背景在 300ms 内以 spring(stiffness:400, damping:32)
 * 滑到该标签下方，hover 时标签亮度提升
 */
export default function TabGlow() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex rounded-full bg-neutral-900 p-1 shadow-lg shadow-neutral-900/30">
        {TABS.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setActive(i)}
            className={
              'relative rounded-full px-5 py-2 text-sm font-medium transition-colors ' +
              (active === i ? 'text-neutral-900' : 'text-neutral-400 hover:text-white')
            }
          >
            {active === i && (
              <motion.span
                layoutId="tab-glow"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="absolute inset-0 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.8)]"
              />
            )}
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">点击切换标签 · 光晕跟随滑动</p>
    </div>
  );
}
