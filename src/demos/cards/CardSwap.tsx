import { useState } from 'react';
import { motion } from 'framer-motion';

const INITIAL = [
  { id: 1, label: '设计规范', color: 'bg-rose-400' },
  { id: 2, label: '组件库', color: 'bg-amber-400' },
];

/**
 * 卡片互换
 * 点“互换位置”时两张卡片在 0.4s 内沿垂直方向交换位置，
 * 交换用 layout 动画平滑过渡，松手即完成
 */
export default function CardSwap() {
  const [items, setItems] = useState(INITIAL);
  const swap = () => setItems((list) => [list[1], list[0]]);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex w-64 flex-col gap-2">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            layout
            transition={{ type: 'spring', stiffness: 300, damping: 25, duration: 0.4 }}
            className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-sm"
          >
            <span className={'h-8 w-8 shrink-0 rounded-lg ' + item.color} />
            <span className="text-sm font-medium">{i + 1}. {item.label}</span>
          </motion.div>
        ))}
      </div>
      <button type="button" onClick={swap} className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-neutral-700">
        ⇅ 互换位置
      </button>
    </div>
  );
}
