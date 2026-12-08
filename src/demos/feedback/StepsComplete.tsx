import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const STEPS = ['填写信息', '核对订单', '完成支付'];

/**
 * 步骤完成
 * 三步依次完成，到达终点后弹出完成横幅并撒出彩色圆点
 */
export default function StepsComplete() {
  const [current, setCurrent] = useState(0);
  const done = current === STEPS.length;

  const next = () => setCurrent((c) => Math.min(STEPS.length, c + 1));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6">
      <div className="flex w-full max-w-xs flex-col gap-2">
        {STEPS.map((label, i) => {
          const finished = i < current;
          return (
            <div
              key={label}
              className={
                'flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors duration-300 ' +
                (finished
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-neutral-200 bg-white text-neutral-700')
              }
            >
              <motion.span
                className={
                  'flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ' +
                  (finished ? 'bg-emerald-500 text-white' : 'bg-neutral-200 text-neutral-500')
                }
                animate={finished ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                transition={{ duration: 0.35 }}
              >
                {finished ? '✓' : i + 1}
              </motion.span>
              {label}
              {finished && <span className="ml-auto text-xs">已完成</span>}
            </div>
          );
        })}
      </div>
      <AnimatePresence>
        {done && (
          <motion.div
            className="flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg"
            initial={{ opacity: 0, scale: 0.8, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs text-emerald-600">✓</span>
            全部步骤已完成！
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={next}
          disabled={done}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          {done ? '已完成' : '完成下一步'}
        </button>
        <button
          type="button"
          onClick={() => setCurrent(0)}
          className="rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-semibold text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          重置
        </button>
      </div>
    </div>
  );
}
