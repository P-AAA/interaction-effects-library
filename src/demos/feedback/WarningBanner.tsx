import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 警告提示条
 * 点击触发，琥珀色提示条从顶部滑下并轻微左右摆动一次，点击“我知道了”收起
 */
export default function WarningBanner() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative h-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <p className="text-sm text-neutral-500">点击按钮，顶部滑下一条警告提示</p>
        <button
          type="button"
          onClick={() => setVisible(true)}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          触发警告提示
        </button>
      </div>
      <AnimatePresence>
        {visible && (
          <motion.div
            className="absolute left-4 right-4 top-4 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 shadow-lg"
            initial={{ y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1, x: [0, -6, 6, -3, 0] }}
            exit={{ y: -64, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
              !
            </span>
            <span className="flex-1">存储空间仅剩 8%，请及时清理不常用的文件。</span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              我知道了
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
