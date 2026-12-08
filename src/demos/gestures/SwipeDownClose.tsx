import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 下滑关闭：下滑 ≥80px 或速度 >500px/s 松手关闭弹窗
 */
export default function SwipeDownClose() {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="relative h-48 w-full max-w-xs overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <p className="absolute inset-0 grid place-items-center text-xs text-neutral-400">
          {open ? '弹窗打开中' : '弹窗已关闭'}
        </p>
        <AnimatePresence>
          {open && (
            <motion.div
              drag="y"
              dragConstraints={{ top: 0, bottom: 200 }}
              dragElastic={0.12}
              dragMomentum={false}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '110%', opacity: 0.4, transition: { duration: 0.25 } }}
              onDragEnd={(_e, info) => {
                if (info.offset.y > 80 || info.velocity.y > 500) setOpen(false);
              }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="absolute inset-x-0 bottom-0 cursor-grab rounded-t-2xl bg-white p-4 shadow-xl active:cursor-grabbing"
            >
              <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-neutral-300" />
              <p className="text-sm font-semibold text-neutral-800">通知设置</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                下滑超过 80px 或快速甩动即可关闭本弹窗，松手后弹簧回弹或滑出。
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white"
        >
          重新打开弹窗
        </button>
      )}
      <p className="text-xs text-neutral-500">拖住弹窗下滑关闭 · 轻滑则弹回原位</p>
    </div>
  );
}
