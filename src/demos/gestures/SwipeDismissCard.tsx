import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 滑动关闭卡片：上滑 ≥70px 或速度 >500px/s 飞出关闭，可恢复
 */
export default function SwipeDismissCard() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex h-44 w-full max-w-xs items-start justify-center overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
        <AnimatePresence>
          {visible && (
            <motion.div
              drag="y"
              dragConstraints={{ top: -160, bottom: 0 }}
              dragElastic={0.15}
              dragMomentum={false}
              initial={{ y: -120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -180, opacity: 0, transition: { duration: 0.22 } }}
              onDragEnd={(_e, info) => {
                if (info.offset.y < -70 || info.velocity.y < -500) setVisible(false);
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="mt-3 w-72 cursor-grab rounded-2xl bg-white p-4 shadow-lg ring-1 ring-neutral-200 active:cursor-grabbing"
            >
              <p className="text-sm font-semibold text-neutral-800">新消息提醒</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                你的订单已发货，预计明天送达。上滑可快速关闭这张卡片。
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        {!visible && <p className="mt-6 text-xs text-neutral-400">卡片已关闭</p>}
      </div>
      {!visible && (
        <button
          type="button"
          onClick={() => setVisible(true)}
          className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white"
        >
          恢复卡片
        </button>
      )}
      <p className="text-xs text-neutral-500">上滑超过 70px 或快速甩动关闭卡片</p>
    </div>
  );
}
