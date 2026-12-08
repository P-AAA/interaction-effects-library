import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 添加变形步进器：圆形“添加”按钮点击后 200ms 内变形为 − 数量 + 步进器，
 * 数字每次滚动 180ms 切换。
 */
export default function AddMorphStepper() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-10 items-center">
        <AnimatePresence mode="wait" initial={false}>
          {count === 0 ? (
            <motion.button
              key="add"
              type="button"
              onClick={() => setCount(1)}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="rounded-full bg-sky-500 px-5 py-2 text-sm font-medium text-white shadow outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              ＋ 添加
            </motion.button>
          ) : (
            <motion.div
              key="stepper"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-1 rounded-full bg-neutral-100 p-1 ring-1 ring-neutral-200"
            >
              <button
                type="button"
                aria-label="减少"
                onClick={() => setCount((c) => Math.max(0, c - 1))}
                className="grid h-8 w-8 place-items-center rounded-full bg-white text-base font-bold text-neutral-700 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                −
              </button>
              <span className="relative block h-6 w-8 overflow-hidden text-center">
                <motion.span
                  key={count}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.18 }}
                  className="block text-sm font-bold leading-6 text-neutral-800"
                >
                  {count}
                </motion.span>
              </span>
              <button
                type="button"
                aria-label="增加"
                onClick={() => setCount((c) => c + 1)}
                className="grid h-8 w-8 place-items-center rounded-full bg-sky-500 text-base font-bold text-white shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                ＋
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-neutral-500">添加按钮变形为步进器 · 数字滚动 180ms</p>
    </div>
  );
}
