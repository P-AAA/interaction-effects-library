import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const MAX = 10;

/**
 * 弹性步进输入框
 * 数字像计数轮一样上下滚动，圆点轨道随数值拉伸
 */
export default function ElasticStepperInput() {
  const [value, setValue] = useState(3);
  const [dir, setDir] = useState(1);

  function step(d: number) {
    setDir(d);
    setValue((v) => Math.max(0, Math.min(MAX, v + d)));
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex items-center gap-4">
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => step(-1)}
          disabled={value === 0}
          aria-label="减少"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-lg text-neutral-700 transition-colors hover:border-neutral-400 disabled:opacity-30"
        >
          −
        </motion.button>
        <div className="relative h-12 w-16 overflow-hidden text-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={{ y: dir * 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: dir * -24, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="absolute inset-0 text-3xl font-bold tabular-nums leading-[48px] text-neutral-900"
            >
              {value}
            </motion.span>
          </AnimatePresence>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => step(1)}
          disabled={value === MAX}
          aria-label="增加"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-lg text-neutral-700 transition-colors hover:border-neutral-400 disabled:opacity-30"
        >
          ＋
        </motion.button>
      </div>
      <div className="flex items-center gap-1.5">
        {Array.from({ length: MAX }, (_, i) => (
          <motion.span
            key={i}
            animate={{ scale: i < value ? 1.35 : 1, backgroundColor: i < value ? '#0ea5e9' : '#d4d4d4' }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className="h-2 w-2 rounded-full"
          />
        ))}
      </div>
      <p className="text-xs text-neutral-500">点 ＋/− · 数字以 spring(stiffness:400, damping:28) 滚动，圆点轨道同步拉伸</p>
    </div>
  );
}
