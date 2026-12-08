import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 滑动关闭提示
 * 提示可左右拖动，拖出 80px 松手即滑出关闭，不足则回弹
 */
export default function SwipeToast() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="relative flex h-44 w-80 items-center justify-center overflow-hidden rounded-2xl bg-neutral-100">
        <AnimatePresence>
          {visible && (
            <motion.div
              className="flex w-64 cursor-grab touch-none items-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm text-white shadow-xl active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 80) setVisible(false);
              }}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-500 text-xs">i</span>
              <span className="flex-1">新版本已发布，左右滑动可关闭</span>
              <span className="text-xs text-neutral-400">→</span>
            </motion.div>
          )}
        </AnimatePresence>
        {!visible && <p className="text-xs text-neutral-400">提示已关闭</p>}
      </div>
      <p className="text-sm text-neutral-500">拖动超过 80px 松手关闭，不足则回弹</p>
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        重新显示提示
      </button>
    </div>
  );
}
