import { useState } from 'react';
import { motion } from 'framer-motion';

const LINKS = ['首页', '产品', '定价', '文档', '社区'];

/**
 * 导航高亮跟随
 * 悬停时半透明高亮块以弹簧滑动到该项下方，点击固定选中状态
 */
export default function NavHighlightFollow() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? active;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <nav className="flex rounded-xl bg-neutral-100 p-1" onMouseLeave={() => setHovered(null)}>
        {LINKS.map((t, i) => (
          <button
            key={t}
            type="button"
            onMouseEnter={() => setHovered(i)}
            onClick={() => setActive(i)}
            className={
              'relative rounded-lg px-4 py-2 text-sm transition-colors ' +
              (shown === i ? 'font-semibold text-neutral-900' : 'text-neutral-500 hover:text-neutral-800')
            }
          >
            {shown === i && (
              <motion.span
                layoutId="nav-highlight"
                transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-white shadow-sm ring-1 ring-neutral-200"
              />
            )}
            <span className="relative">{t}</span>
          </button>
        ))}
      </nav>
      <p className="text-xs text-neutral-500">悬停高亮跟随 · 点击固定：{LINKS[active]}</p>
    </div>
  );
}
