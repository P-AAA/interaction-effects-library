import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 删除撤销
 * 点击删除，条目左滑消失并弹出带 5 秒倒计时条的撤销提示，超时后彻底删除
 */
export default function DeleteUndo() {
  const [deleted, setDeleted] = useState(false);
  const [gone, setGone] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => { if (timer.current) window.clearTimeout(timer.current); };
  }, []);

  const remove = () => {
    setDeleted(true);
    timer.current = window.setTimeout(() => setGone(true), 5000);
  };
  const undo = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setDeleted(false);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6">
      <div className="relative w-full max-w-xs overflow-hidden">
        <AnimatePresence>
          {!deleted && !gone && (
            <motion.div key="item" className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700 shadow-sm" exit={{ x: -320, opacity: 0 }} transition={{ duration: 0.35, ease: 'easeInOut' }}>
              <span className="text-sky-500">▣</span>
              <span className="flex-1">旅行照片合集.zip</span>
              <button type="button" onClick={remove} className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 outline-none focus-visible:ring-2 focus-visible:ring-red-500">删除</button>
            </motion.div>
          )}
        </AnimatePresence>
        {gone && (
          <p className="rounded-xl border border-dashed border-neutral-300 px-4 py-3 text-center text-sm text-neutral-500">
            文件已彻底删除
            <button type="button" onClick={() => { setGone(false); setDeleted(false); }} className="ml-2 font-semibold text-sky-600 outline-none focus-visible:ring-2 focus-visible:ring-sky-500">恢复</button>
          </p>
        )}
      </div>
      <AnimatePresence>
        {deleted && !gone && (
          <motion.div className="w-full max-w-xs overflow-hidden rounded-xl bg-neutral-900 text-sm text-white shadow-xl" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
            <div className="flex items-center justify-between px-4 py-3">
              <span>已删除该文件</span>
              <button type="button" onClick={undo} className="font-semibold text-sky-400 outline-none focus-visible:ring-2 focus-visible:ring-sky-400">撤销</button>
            </div>
            <motion.div className="h-1 bg-sky-400" initial={{ width: '100%' }} animate={{ width: '0%' }} transition={{ duration: 5, ease: 'linear' }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
