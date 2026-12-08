import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL = [
  { id: 1, label: '项目周报', meta: '今天 09:12' },
  { id: 2, label: '设计评审纪要', meta: '昨天 18:40' },
  { id: 3, label: '客户反馈汇总', meta: '昨天 11:05' },
];

/**
 * 左滑归档：左滑 ≥60px 松手归档，行体飞出后显示撤销
 */
export default function SwipeArchive() {
  const [items, setItems] = useState(INITIAL);
  const [archived, setArchived] = useState<string | null>(null);

  const archive = (id: number, label: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    setArchived(label);
  };
  const undo = () => {
    if (!archived) return;
    setItems((prev) => [...prev, { id: Date.now(), label: archived, meta: '刚刚归档' }]);
    setArchived(null);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex w-full max-w-xs flex-col gap-2">
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              exit={{ x: -320, opacity: 0, transition: { duration: 0.22 } }}
              className="relative overflow-hidden rounded-xl bg-emerald-500"
            >
              <span className="absolute inset-y-0 right-0 flex w-24 items-center justify-center text-sm font-semibold text-white">
                归档
              </span>
              <motion.div
                drag="x"
                dragConstraints={{ left: -120, right: 0 }}
                dragElastic={0.08}
                dragMomentum={false}
                onDragEnd={(_e, info) => {
                  if (info.offset.x < -60) archive(item.id, item.label);
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="relative flex cursor-grab items-center rounded-xl bg-white px-4 py-3 text-sm font-medium text-neutral-800 shadow-sm ring-1 ring-neutral-200 active:cursor-grabbing"
              >
                {item.label}
                <span className="ml-auto text-xs text-neutral-400">{item.meta}</span>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">
        {archived ? (
          <>
            已归档「{archived}」·{' '}
            <button type="button" onClick={undo} className="font-semibold text-emerald-600 underline">
              撤销
            </button>
          </>
        ) : (
          '左滑超过 60px 松手归档'
        )}
      </p>
    </div>
  );
}
