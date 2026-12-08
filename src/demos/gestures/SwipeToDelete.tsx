import { useState } from 'react';
import { motion } from 'framer-motion';

const INITIAL = [
  { id: 1, label: '消息通知' },
  { id: 2, label: '系统更新' },
  { id: 3, label: '好友请求' },
];

/**
 * 滑动删除：左滑露出删除按钮，左移 ≥48px 停在 -96px，点击删除该行
 */
export default function SwipeToDelete() {
  const [items, setItems] = useState(INITIAL);
  const [openId, setOpenId] = useState<number | null>(null);
  const remove = (id: number) => setItems((prev) => prev.filter((it) => it.id !== id));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex w-full max-w-xs flex-col gap-2">
        {items.map((item) => (
          <div key={item.id} className="relative overflow-hidden rounded-xl">
            <button
              type="button"
              onClick={() => remove(item.id)}
              className="absolute inset-y-0 right-0 w-24 bg-rose-500 text-sm font-semibold text-white"
            >
              删除
            </button>
            <motion.div
              drag="x"
              dragConstraints={{ left: -96, right: 0 }}
              dragElastic={0.08}
              dragMomentum={false}
              animate={{ x: openId === item.id ? -96 : 0 }}
              onDragEnd={(_e, info) => setOpenId(info.offset.x < -48 ? item.id : null)}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              className="relative flex cursor-grab items-center rounded-xl bg-white px-4 py-3 text-sm font-medium text-neutral-800 shadow-sm ring-1 ring-neutral-200 active:cursor-grabbing"
            >
              {item.label}
              <span className="ml-auto text-xs text-neutral-400">左滑 →</span>
            </motion.div>
          </div>
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        {items.length === 0 ? '已全部删除 · 刷新后恢复' : '左滑露出删除按钮 · 点击删除'}
      </p>
    </div>
  );
}
