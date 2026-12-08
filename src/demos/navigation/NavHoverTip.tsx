import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ITEMS = [
  { icon: '⌂', label: '首页', tip: '回到首页' },
  { icon: '⌕', label: '搜索', tip: '搜索全部内容' },
  { icon: '✉', label: '消息', tip: '查看未读消息' },
  { icon: '⚙', label: '设置', tip: '打开设置面板' },
];

/**
 * 导航悬停提示
 * 悬停导航图标时上方浮现文字气泡，150ms 内淡入上浮，移出消失
 */
export default function NavHoverTip() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="flex gap-2 rounded-2xl bg-neutral-900 p-2">
        {ITEMS.map((it, i) => (
          <div key={it.label} className="relative">
            <button
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              aria-label={it.label}
              className={
                'grid h-11 w-11 place-items-center rounded-xl text-lg transition-colors ' +
                (active === i ? 'bg-white/15 text-white' : 'text-neutral-400 hover:bg-white/5 hover:text-white')
              }
            >
              {it.icon}
            </button>
            <AnimatePresence>
              {hovered === i && (
                <motion.span
                  initial={{ opacity: 0, y: 4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-neutral-900 px-2.5 py-1.5 text-xs text-white shadow-lg ring-1 ring-white/10"
                >
                  {it.tip}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        ))}
      </nav>
      <p className="text-xs text-neutral-500">悬停图标查看提示 · 当前：{ITEMS[active].label}</p>
    </div>
  );
}
