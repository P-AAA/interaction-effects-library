import { useState } from 'react';
import { motion } from 'framer-motion';

const INITIAL = [
  { id: 1, label: '设计规范', color: 'bg-rose-400' },
  { id: 2, label: '组件库', color: 'bg-amber-400' },
  { id: 3, label: '动效案例', color: 'bg-emerald-400' },
  { id: 4, label: '上线清单', color: 'bg-sky-400' },
];

/**
 * 卡片洗牌
 * 点“洗牌”时 4 张卡片随机打乱顺序，每张卡用 layout 动画在 0.4s 内
 * 平滑移动到新位置，下方实时显示当前顺序
 */
export default function CardShuffle() {
  const [items, setItems] = useState(INITIAL);

  const shuffle = () => {
    setItems((list) => {
      const next = [...list];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="grid w-64 grid-cols-2 gap-2">
        {items.map((item) => (
          <motion.div
            key={item.id}
            layout
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={'flex h-16 items-center justify-center rounded-xl text-sm font-semibold text-white shadow-sm ' + item.color}
          >
            {item.label}
          </motion.div>
        ))}
      </div>
      <button type="button" onClick={shuffle} className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-neutral-700">
        ♻ 洗牌
      </button>
      <p className="w-64 text-center text-xs text-neutral-500">当前顺序：{items.map((i) => i.label).join(' → ')}</p>
    </div>
  );
}
