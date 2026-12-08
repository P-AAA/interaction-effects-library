import { useState } from 'react';
import { motion } from 'framer-motion';

const CATS = [
  { name: '全部', count: 24 },
  { name: '设计', count: 9 },
  { name: '开发', count: 8 },
  { name: '产品', count: 7 },
];

/**
 * 分类筛选导航
 * 点击分类胶囊，选中项背景滑动跟随，下方列表即时过滤出对应条目
 */
export default function CategoryFilterNav() {
  const [active, setActive] = useState('全部');
  const shown = active === '全部' ? CATS.slice(1) : CATS.filter((c) => c.name === active);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-1 rounded-full bg-neutral-100 p-1">
        {CATS.map((c) => (
          <button
            key={c.name}
            type="button"
            onClick={() => setActive(c.name)}
            className={'relative rounded-full px-4 py-1.5 text-sm transition-colors ' + (active === c.name ? 'text-white' : 'text-neutral-600 hover:text-neutral-900')}
          >
            {active === c.name && (
              <motion.span layoutId="cat-filter-pill" transition={{ type: 'spring', stiffness: 400, damping: 30 }} className="absolute inset-0 rounded-full bg-neutral-900" />
            )}
            <span className="relative">
              {c.name} <span className="text-[11px] opacity-70">{c.count}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {shown.map((c) => (
          <motion.span
            key={c.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-lg bg-white px-3 py-2 text-xs text-neutral-600 shadow-sm ring-1 ring-neutral-200"
          >
            {c.name} · {c.count} 条效果
          </motion.span>
        ))}
      </div>
    </div>
  );
}
