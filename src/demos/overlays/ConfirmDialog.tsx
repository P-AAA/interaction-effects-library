import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 确认对话框
 * 点击删除按钮，对话框从 scale(0.94) + 下移 8px 在 180ms 内弹出，
 * 遮罩淡入 45% 黑；确认后按钮变「已删除」状态
 */
export default function ConfirmDialog() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setDeleted(false);
            setOpen(true);
          }}
          className="rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-red-600/25 outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        >
          删除文件
        </button>
        <p className="text-xs text-neutral-500">
          {deleted ? '已删除「设计稿-v3.fig」' : '点击后弹出确认对话框'}
        </p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute left-1/2 top-1/2 w-60 rounded-2xl bg-white p-4 shadow-2xl"
              initial={{ opacity: 0, scale: 0.94, x: '-50%', y: '-46%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.96, x: '-50%', y: '-48%' }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm font-semibold">确认删除？</p>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                「设计稿-v3.fig」将被移入回收站，30 天后彻底删除。
              </p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-lg border border-neutral-200 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  取消
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeleted(true);
                    setOpen(false);
                  }}
                  className="flex-1 rounded-lg bg-red-600 py-2 text-xs font-medium text-white hover:bg-red-700"
                >
                  确认删除
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
