import { useState } from 'react';
import { motion } from 'framer-motion';

const ITEMS = ['全部', '热门', '最新', '收藏'];

/**
 * 胶囊导航
 * 点击后胶囊背景以 spring(stiffness:400, damping:30) 在 250ms 内滑到选中项，
 * 文字颜色同步由灰变白
 */
export default function PillNav() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex rounded-full bg-neutral-200/70 p-1">
        {ITEMS.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setActive(i)}
            className={
              'relative rounded-full px-5 py-2 text-sm font-medium transition-colors ' +
              (active === i ? 'text-white' : 'text-neutral-600 hover:text-neutral-900')
            }
          >
            {active === i && (
              <motion.span
                layoutId="pill-nav"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="absolute inset-0 rounded-full bg-neutral-900 shadow-md"
              />
            )}
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">当前分类：{ITEMS[active]} · 胶囊背景滑动跟随</p>
    </div>
  );
}
