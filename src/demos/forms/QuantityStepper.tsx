import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 数量步进器
 * 点 − / ＋ 以 1 增减，数字切换时纵向滚动翻页，到达上下限按钮变灰
 */
const MIN = 1;
const MAX = 9;
const PRICE = 29;

export default function QuantityStepper() {
  const [count, setCount] = useState(2);
  const [dir, setDir] = useState(1);

  const change = (delta: number) => {
    setDir(delta);
    setCount((c) => Math.min(MAX, Math.max(MIN, c + delta)));
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex items-center gap-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          onClick={() => change(-1)}
          disabled={count <= MIN}
          aria-label="减少数量"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-lg text-neutral-700 transition disabled:cursor-not-allowed disabled:opacity-30"
        >
          −
        </motion.button>
        <div className="h-10 w-12 overflow-hidden rounded-xl border border-neutral-200 bg-white">
          <motion.div
            key={count}
            initial={{ y: dir > 0 ? 24 : -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="flex h-10 items-center justify-center text-lg font-bold tabular-nums text-neutral-900"
          >
            {count}
          </motion.div>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          onClick={() => change(1)}
          disabled={count >= MAX}
          aria-label="增加数量"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-lg text-neutral-700 transition disabled:cursor-not-allowed disabled:opacity-30"
        >
          ＋
        </motion.button>
      </div>
      <p className="text-xs text-neutral-500">
        单价 ¥{PRICE} · 小计 ¥{count * PRICE} · 范围 {MIN}–{MAX} 件
      </p>
    </div>
  );
}
