import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 长按气泡
 * 按住按钮 500ms 后气泡 160ms 内从下方上浮出现，松手 120ms 内淡出；
 * 按住过程中按钮下方出现填充进度条
 */
export default function LongPressTooltip() {
  const [show, setShow] = useState(false);
  const [holding, setHolding] = useState(false);
  const timer = useRef<number | null>(null);

  const start = () => {
    setHolding(true);
    timer.current = window.setTimeout(() => setShow(true), 500);
  };

  const end = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setHolding(false);
    setShow(false);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <div className="relative">
          <button
            type="button"
            onPointerDown={start}
            onPointerUp={end}
            onPointerLeave={end}
            className="select-none rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            长按我 0.5 秒
          </button>
          {holding && (
            <motion.div
              className="absolute -bottom-1.5 left-0 h-1 rounded-full bg-sky-500"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.5, ease: 'linear' }}
            />
          )}
          <AnimatePresence>
            {show && (
              <motion.span
                className="absolute bottom-full left-1/2 mb-2 whitespace-nowrap rounded-lg bg-neutral-900 px-2.5 py-1.5 text-[11px] text-white shadow-lg"
                initial={{ opacity: 0, y: 6, scale: 0.95, x: '-50%' }}
                animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
                exit={{ opacity: 0, y: 4, scale: 0.95, x: '-50%' }}
                transition={{ duration: 0.16 }}
              >
                长按触发的补充说明
                <span className="absolute left-1/2 top-full -translate-x-1/2 border-[5px] border-transparent border-t-neutral-900" />
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <p className="text-xs text-neutral-500">按住 500ms 才出现气泡，防误触</p>
      </div>
    </div>
  );
}
