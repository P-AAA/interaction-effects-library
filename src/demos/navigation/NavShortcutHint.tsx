import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINKS = [
  { label: '首页', key: '1' },
  { label: '搜索', key: '2' },
  { label: '收藏', key: '3' },
  { label: '设置', key: '4' },
];

/**
 * 导航快捷键提示
 * 悬停导航项时右上角浮现键盘快捷键，按数字键 1–4 也可直接切换
 */
export default function NavShortcutHint() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="flex gap-2 rounded-2xl bg-neutral-900 p-2 text-white" tabIndex={0} onKeyDown={(e) => {
        const n = Number(e.key) - 1;
        if (n >= 0 && n < LINKS.length) setActive(n);
      }}>
        {LINKS.map((l, i) => (
          <button
            key={l.label}
            type="button"
            onClick={() => setActive(i)}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className={
              'relative rounded-xl px-4 py-2 text-sm transition-colors ' +
              (active === i ? 'bg-white/15 font-semibold' : 'text-neutral-400 hover:bg-white/5 hover:text-white')
            }
          >
            {l.label}
            <AnimatePresence>
              {hovered === i && (
                <motion.kbd
                  initial={{ opacity: 0, y: 4, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute -top-2.5 right-1 rounded border border-neutral-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-neutral-700 shadow"
                >
                  {l.key}
                </motion.kbd>
              )}
            </AnimatePresence>
          </button>
        ))}
      </nav>
      <p className="text-xs text-neutral-500">悬停显示快捷键 · 点击导航栏后按 1–4 切换：{LINKS[active].label}</p>
    </div>
  );
}
