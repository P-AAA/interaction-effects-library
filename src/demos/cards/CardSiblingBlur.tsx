import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 卡片兄弟模糊聚焦
 * 悬停其中一张卡片时它放大 1.06 浮起，其余兄弟卡片在 0.3s 内模糊 3px 并变暗
 */
const ITEMS = [
  { icon: '✦', title: '设计规范', color: 'bg-rose-400' },
  { icon: '▣', title: '组件库', color: 'bg-amber-400' },
  { icon: '♪', title: '动效案例', color: 'bg-emerald-400' },
];

export default function CardSiblingBlur() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex gap-3">
        {ITEMS.map((item, i) => (
          <motion.button
            key={item.title}
            type="button"
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            animate={{
              scale: active === i ? 1.06 : 1,
              y: active === i ? -4 : 0,
              filter: active !== null && active !== i ? 'blur(3px) brightness(0.6)' : 'blur(0px) brightness(1)',
              opacity: active !== null && active !== i ? 0.55 : 1,
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex h-32 w-24 flex-col items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-white shadow-[0_8px_20px_rgba(0,0,0,0.08)] outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <span className={'grid h-9 w-9 place-items-center rounded-full text-white ' + item.color}>{item.icon}</span>
            <span className="text-xs font-medium">{item.title}</span>
          </motion.button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">{active === null ? '悬停一张卡片，其余卡片模糊变暗' : '聚焦：' + ITEMS[active].title + ' · 其余模糊 3px'}</p>
    </div>
  );
}
