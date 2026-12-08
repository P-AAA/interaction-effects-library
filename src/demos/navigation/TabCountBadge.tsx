import { useState } from 'react';
import { motion } from 'framer-motion';

const INITIAL = [
  { name: '全部', count: 12 },
  { name: '未读', count: 5 },
  { name: '收藏', count: 3 },
];

/**
 * 标签计数角标
 * 每个标签带数量角标，点击切换标签，点“＋1”给当前标签计数加一
 */
export default function TabCountBadge() {
  const [tabs, setTabs] = useState(INITIAL);
  const [active, setActive] = useState(0);
  const bump = () => setTabs(tabs.map((t, i) => (i === active ? { ...t, count: t.count + 1 } : t)));
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-1 rounded-full bg-neutral-100 p-1">
        {tabs.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setActive(i)}
            className={
              'relative rounded-full px-4 py-2 text-sm transition-colors ' +
              (active === i ? 'bg-neutral-900 font-semibold text-white shadow' : 'text-neutral-600 hover:text-neutral-900')
            }
          >
            {t.name}
            <motion.span
              key={t.count}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              className={
                'ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ' +
                (active === i ? 'bg-white/20 text-white' : 'bg-neutral-200 text-neutral-600')
              }
            >
              {t.count}
            </motion.span>
          </button>
        ))}
      </div>
      <button type="button" onClick={bump} className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs text-neutral-600 transition-transform active:scale-95">
        ＋1 给「{tabs[active].name}」加一条
      </button>
    </div>
  );
}
