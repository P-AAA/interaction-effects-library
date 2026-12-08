import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 卡片弹出
 * 点“弹出卡片”时卡片由 scale 0.5、透明度 0 弹出到 scale 1、透明度 1，
 * spring(stiffness:300, damping:15) 带轻微过冲；再点收回
 */
export default function CardPopIn() {
  const [show, setShow] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-44 w-64 items-center justify-center">
        <AnimatePresence>
          {show && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="w-64 rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
            >
              <p className="text-2xl text-sky-500">✦</p>
              <p className="mt-2 font-semibold">卡片弹出</p>
              <p className="mt-1 text-xs leading-5 text-neutral-500">卡片从 0.5 倍大小弹出，带轻微过冲；点下方按钮可以收回再弹。</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button type="button" onClick={() => setShow((s) => !s)} className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white hover:bg-neutral-700">
        {show ? '收回卡片' : '弹出卡片'}
      </button>
    </div>
  );
}
