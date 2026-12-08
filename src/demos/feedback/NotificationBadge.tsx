import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 通知徽标
 * 点击“模拟新消息”，徽标数字弹簧弹出 +1；点击铃铛清空未读
 */
export default function NotificationBadge() {
  const [count, setCount] = useState(3);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => setCount(0)}
          className="relative rounded-full border border-neutral-200 bg-white p-4 text-2xl text-neutral-700 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          aria-label="通知中心"
        >
          ✉
          <AnimatePresence>
            {count > 0 && (
              <motion.span
                key={count}
                className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-bold text-white"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              >
                {count}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        <span className="text-sm text-neutral-600">{count > 0 ? '你有 ' + count + ' 条未读消息' : '没有未读消息'}</span>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          模拟新消息
        </button>
        <button
          type="button"
          onClick={() => setCount(0)}
          className="rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-semibold text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          全部已读
        </button>
      </div>
    </div>
  );
}
