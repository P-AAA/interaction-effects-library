import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * 数量步进器
 * 购物车数量调节，点 +/− 时数字弹跳 1.2 倍，总价随数量实时计算
 */
const PRICE = 39;

export default function QuantityStepper() {
  const [qty, setQty] = useState(2);
  const step = (d: number) => setQty((q) => Math.max(1, Math.min(99, q + d)));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6">
      <div className="flex w-full max-w-[240px] items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
        <div>
          <p className="text-sm font-semibold text-neutral-800">蓝莓果汁 500ml</p>
          <p className="text-xs text-neutral-400">¥{PRICE} / 瓶</p>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            aria-label="减少数量"
            onClick={() => step(-1)}
            whileTap={{ scale: 0.85 }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 text-base font-bold text-neutral-600"
          >
            −
          </motion.button>
          <motion.span
            key={qty}
            className="w-6 text-center text-base font-bold text-neutral-900"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          >
            {qty}
          </motion.span>
          <motion.button
            type="button"
            aria-label="增加数量"
            onClick={() => step(1)}
            whileTap={{ scale: 0.85 }}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-base font-bold text-white"
          >
            ＋
          </motion.button>
        </div>
      </div>
      <p className="text-xs text-neutral-500">
        小计 <span className="text-sm font-bold text-rose-500">¥{PRICE * qty}</span> · 数量 1–99
      </p>
    </div>
  );
}
