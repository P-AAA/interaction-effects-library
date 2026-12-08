import { useState } from 'react';
import { motion } from 'framer-motion';

const CARDS = [
  { id: 1, label: '卡片 A', bg: 'bg-sky-500' },
  { id: 2, label: '卡片 B', bg: 'bg-rose-500' },
  { id: 3, label: '卡片 C', bg: 'bg-amber-500' },
  { id: 4, label: '卡片 D', bg: 'bg-emerald-500' },
];

/**
 * 手势堆叠卡片：横向拖动顶层卡片，超过 100px 松手飞出，下一张上浮
 */
export default function GestureStack() {
  const [order, setOrder] = useState(CARDS);
  const [leaving, setLeaving] = useState<'left' | 'right' | null>(null);
  const [note, setNote] = useState('左滑跳过 · 右滑喜欢');

  const swipe = (dir: 'left' | 'right') => {
    if (leaving) return;
    setLeaving(dir);
    setNote(dir === 'left' ? '已跳过' : '已喜欢');
    window.setTimeout(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setLeaving(null);
    }, 220);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative h-44 w-56">
        {[...order].reverse().map((card, i) => {
          const depth = order.length - 1 - i;
          const isTop = depth === 0;
          return (
            <motion.div
              key={card.id}
              drag={isTop && !leaving ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.9}
              onDragEnd={(_e, info) => {
                if (info.offset.x > 100) swipe('right');
                else if (info.offset.x < -100) swipe('left');
              }}
              animate={{
                scale: 1 - depth * 0.06,
                y: depth * 10,
                x: isTop && leaving ? (leaving === 'left' ? -320 : 320) : 0,
                opacity: isTop && leaving ? 0 : 1 - depth * 0.15,
                rotate: isTop && leaving ? (leaving === 'left' ? -18 : 18) : 0,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className={
                'absolute inset-x-0 top-0 flex h-40 cursor-grab items-center justify-center rounded-2xl text-lg font-bold text-white shadow-xl active:cursor-grabbing ' +
                card.bg
              }
            >
              {card.label}
            </motion.div>
          );
        })}
      </div>
      <p className="text-xs text-neutral-500">{note} · 拖动超过 100px 飞出</p>
    </div>
  );
}
