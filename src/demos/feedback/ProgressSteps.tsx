import { useState } from 'react';
import { motion } from 'framer-motion';

const STEPS = ['下单', '付款', '发货', '签收'];

/**
 * 步骤进度
 * 点击下一步，当前步骤打勾、连接线填充到下一站，到达终点后可重置
 */
export default function ProgressSteps() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => Math.min(STEPS.length - 1, c + 1));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-6">
      <div className="w-full max-w-sm">
        <div className="relative flex justify-between">
          <div className="absolute left-0 right-0 top-4 h-0.5 bg-neutral-200" />
          <motion.div
            className="absolute left-0 top-4 h-0.5 bg-sky-500"
            animate={{ width: (current / (STEPS.length - 1)) * 100 + '%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          />
          {STEPS.map((label, i) => {
            const done = i < current;
            const active = i === current;
            return (
              <div key={label} className="relative z-10 flex w-12 flex-col items-center gap-2">
                <motion.div
                  className={
                    'flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-bold ' +
                    (done
                      ? 'border-sky-500 bg-sky-500 text-white'
                      : active
                        ? 'border-sky-500 bg-white text-sky-500'
                        : 'border-neutral-300 bg-white text-neutral-400')
                  }
                  animate={active ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  {done ? '✓' : i + 1}
                </motion.div>
                <span className={'text-xs ' + (active ? 'font-semibold text-neutral-900' : 'text-neutral-500')}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <p className="text-xs text-neutral-500">
        当前：第 {current + 1} 步 · {STEPS[current]}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={next}
          disabled={current === STEPS.length - 1}
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          下一步
        </button>
        <button
          type="button"
          onClick={() => setCurrent(0)}
          className="rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-semibold text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          重置
        </button>
      </div>
    </div>
  );
}
