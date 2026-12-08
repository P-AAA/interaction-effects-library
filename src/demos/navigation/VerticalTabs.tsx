import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TABS = [
  { name: '全部', items: ['效果 A', '效果 B', '效果 C'] },
  { name: '收藏', items: ['效果 A', '效果 C'] },
  { name: '最近', items: ['效果 B'] },
];

/**
 * 垂直标签页
 * 点击左侧竖排标签，右侧内容区淡入切换为对应列表
 */
export default function VerticalTabs() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex h-full items-stretch justify-center gap-3">
      <div className="flex w-24 flex-col gap-1 rounded-xl bg-neutral-100 p-1">
        {TABS.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setActive(i)}
            className={
              'relative rounded-lg px-3 py-2 text-left text-sm transition-colors ' +
              (active === i ? 'font-semibold text-neutral-900' : 'text-neutral-500 hover:text-neutral-800')
            }
          >
            {active === i && (
              <motion.span layoutId="vertical-tab-bg" transition={{ type: 'spring', stiffness: 400, damping: 30 }} className="absolute inset-0 rounded-lg bg-white shadow-sm" />
            )}
            <span className="relative">{t.name}</span>
          </button>
        ))}
      </div>
      <div className="flex-1 rounded-xl border border-neutral-200 bg-white p-4">
        <AnimatePresence mode="wait">
          <motion.ul
            key={active}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18 }}
            className="space-y-2 text-sm text-neutral-600"
          >
            {TABS[active].items.map((it) => (
              <li key={it} className="rounded-lg bg-neutral-50 px-3 py-2 ring-1 ring-neutral-100">{it}</li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
