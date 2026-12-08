import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 步进器
 * 点 +/− 时数字向上或向下滚动切换，到达边界时按钮变灰并轻微抖动提示
 */
export default function Stepper() {
  const [v, setV] = useState(3);
  const [dir, setDir] = useState(1);
  const [shake, setShake] = useState(false);

  const step = (d: number) => {
    const next = v + d;
    if (next < 0 || next > 10) {
      setShake(true);
      setTimeout(() => setShake(false), 200);
      return;
    }
    setDir(d);
    setV(next);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <motion.div
        className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white p-1 shadow-sm"
        animate={shake ? { x: [0, -4, 4, -3, 0] } : { x: 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.button
          type="button"
          aria-label="减少"
          onClick={() => step(-1)}
          whileTap={{ scale: 0.85 }}
          disabled={v === 0}
          className="flex h-9 w-9 items-center justify-center rounded-full text-lg font-bold text-neutral-700 transition-colors hover:bg-neutral-100 disabled:opacity-30"
        >
          −
        </motion.button>
        <div className="relative h-8 w-10 overflow-hidden text-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={v}
              className="absolute inset-0 flex items-center justify-center text-lg font-bold text-neutral-900"
              initial={{ y: dir * 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -dir * 16, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {v}
            </motion.span>
          </AnimatePresence>
        </div>
        <motion.button
          type="button"
          aria-label="增加"
          onClick={() => step(1)}
          whileTap={{ scale: 0.85 }}
          disabled={v === 10}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-500 text-lg font-bold text-white transition-colors hover:bg-sky-600 disabled:opacity-30"
        >
          ＋
        </motion.button>
      </motion.div>
      <p className="text-xs text-neutral-500">范围 0–10 · 数字滚动切换 · 到边界抖动提示</p>
    </div>
  );
}
