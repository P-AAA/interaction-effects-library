import { useState } from 'react';
import { motion } from 'framer-motion';

const INITIAL = [
  { id: 1, label: '山间日出', fav: false },
  { id: 2, label: '城市夜景', fav: false },
  { id: 3, label: '海边落日', fav: false },
];

/**
 * 右滑收藏：右滑 ≥48px 松手收藏，心形填满并弹出计数
 */
export default function SwipeFavorite() {
  const [items, setItems] = useState(INITIAL);
  const favCount = items.filter((it) => it.fav).length;

  const toggleFav = (id: number) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, fav: !it.fav } : it)));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex w-full max-w-xs flex-col gap-2">
        {items.map((item) => (
          <div key={item.id} className="relative overflow-hidden rounded-xl bg-amber-400">
            <span className="absolute inset-y-0 left-0 flex w-24 items-center justify-center text-xl text-white">
              ♥
            </span>
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 120 }}
              dragElastic={0.08}
              dragMomentum={false}
              animate={{ x: 0 }}
              onDragEnd={(_e, info) => {
                if (info.offset.x > 48) toggleFav(item.id);
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              className="relative flex cursor-grab items-center rounded-xl bg-white px-4 py-3 text-sm font-medium text-neutral-800 shadow-sm ring-1 ring-neutral-200 active:cursor-grabbing"
            >
              {item.label}
              <motion.span
                animate={{ scale: item.fav ? [1, 1.5, 1] : 1 }}
                transition={{ duration: 0.3 }}
                className={`ml-auto text-lg leading-none ${item.fav ? 'text-rose-500' : 'text-neutral-300'}`}
              >
                ♥
              </motion.span>
            </motion.div>
          </div>
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        右滑超过 48px 松手收藏 · 已收藏 {favCount} 张
      </p>
    </div>
  );
}
