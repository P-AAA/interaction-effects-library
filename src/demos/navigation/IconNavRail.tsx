import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ITEMS = [
  { icon: '⌂', label: '首页' },
  { icon: '▦', label: '工作台' },
  { icon: '✉', label: '消息' },
  { icon: '⚙', label: '设置' },
];

/**
 * 图标导航轨
 * 竖排图标轨，点击切换选中项，左侧出现彩色指示条，悬停浮现文字标签
 */
export default function IconNavRail() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className="flex h-full items-center justify-center gap-4">
      <nav className="flex flex-col gap-1 rounded-2xl bg-neutral-900 p-2">
        {ITEMS.map((it, i) => (
          <div key={it.label} className="relative">
            <button
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              aria-label={it.label}
              className={
                'relative grid h-11 w-11 place-items-center rounded-xl text-lg transition-colors ' +
                (active === i ? 'bg-white/15 text-white' : 'text-neutral-400 hover:bg-white/5 hover:text-white')
              }
            >
              {active === i && (
                <motion.span layoutId="rail-indicator" className="absolute -left-2 top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-sky-400" />
              )}
              {it.icon}
            </button>
            <AnimatePresence>
              {hovered === i && (
                <motion.span
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-full top-1/2 z-10 ml-2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-900 px-2 py-1 text-xs text-white shadow-lg"
                >
                  {it.label}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        ))}
      </nav>
      <p className="text-xs text-neutral-500">当前：{ITEMS[active].label}</p>
    </div>
  );
}
