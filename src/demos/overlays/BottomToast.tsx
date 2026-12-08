import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 底部提示条
 * 点击后提示条 240ms 内从底部中心上浮出现，3 秒后自动下滑消失；
 * 点「撤销」可立即关闭并显示已撤销反馈
 */
export default function BottomToast() {
  const [show, setShow] = useState(false);
  const [undone, setUndone] = useState(false);

  useEffect(() => {
    if (!show) return;
    const t = window.setTimeout(() => setShow(false), 3000);
    return () => window.clearTimeout(t);
  }, [show]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setUndone(false);
            setShow(true);
          }}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          删除这条笔记
        </button>
        <p className="text-xs text-neutral-500">{undone ? '已撤销删除' : '底部提示条 3 秒后自动消失'}</p>
      </div>

      <AnimatePresence>
        {show && (
          <motion.div
            className="absolute bottom-4 left-1/2 flex items-center gap-3 rounded-full bg-neutral-900 py-2 pl-4 pr-2 text-white shadow-xl"
            initial={{ opacity: 0, y: 24, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 16, x: '-50%' }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs">笔记已删除</span>
            <button
              type="button"
              onClick={() => {
                setUndone(true);
                setShow(false);
              }}
              className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium"
            >
              撤销
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
