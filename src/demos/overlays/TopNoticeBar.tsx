import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 顶部通知条
 * 点击后通知条 260ms 内从顶部 y(-100%) 滑入，停留 4 秒后自动
 * 上滑收起；点「查看」或 ✕ 立即关闭
 */
export default function TopNoticeBar() {
  const [show, setShow] = useState(false);
  const [read, setRead] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!show) return;
    timer.current = window.setTimeout(() => setShow(false), 4000);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [show]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setRead(false);
            setShow(true);
          }}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          推送一条通知
        </button>
        <p className="text-xs text-neutral-500">{read ? '已查看最新通知' : '通知条从顶部滑入，4 秒后自动收起'}</p>
      </div>

      <AnimatePresence>
        {show && (
          <motion.div
            className="absolute inset-x-3 top-3 flex items-center gap-3 rounded-xl bg-neutral-900 px-3 py-2.5 text-white shadow-xl"
            initial={{ y: '-120%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-120%', opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sky-500 text-xs">✉</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">系统更新完成</p>
              <p className="truncate text-[11px] text-white/60">v2.4.0 已上线，新增 12 个动效案例</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setRead(true);
                setShow(false);
              }}
              className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-900"
            >
              查看
            </button>
            <button
              type="button"
              aria-label="关闭"
              onClick={() => setShow(false)}
              className="shrink-0 text-white/50 hover:text-white"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
