import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 定价切换卡片
 * 切换月付/年付时价格数字在 0.25s 内向上滑出、向下淡入，
 * 年付显示 8 折价与“省 20%”徽标
 */
export default function PricingToggleCard() {
  const [yearly, setYearly] = useState(false);
  const price = yearly ? 19 : 24;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex rounded-full border border-neutral-200 bg-neutral-100 p-1 text-sm">
        <button type="button" onClick={() => setYearly(false)} className={'rounded-full px-4 py-1.5 font-medium transition-colors ' + (yearly ? 'text-neutral-500' : 'bg-white text-neutral-900 shadow-sm')}>
          月付
        </button>
        <button type="button" onClick={() => setYearly(true)} className={'rounded-full px-4 py-1.5 font-medium transition-colors ' + (yearly ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500')}>
          年付
        </button>
      </div>
      <div className="w-64 rounded-2xl border border-neutral-200 bg-white p-5 text-center shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <p className="text-sm font-semibold">专业版</p>
        <div className="mt-2 flex h-12 items-end justify-center overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={price}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="text-4xl font-bold"
            >
              ¥{price}
            </motion.span>
          </AnimatePresence>
          <span className="mb-1 ml-1 text-xs text-neutral-400">/ 月</span>
        </div>
        {yearly && <p className="mt-1 text-xs font-medium text-emerald-600">年付 8 折 · 省 20%</p>}
        <p className="mt-2 text-xs leading-5 text-neutral-500">切换计费周期，价格数字上下滑动切换，年付自动显示折扣价。</p>
      </div>
    </div>
  );
}
