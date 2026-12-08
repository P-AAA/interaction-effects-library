import { useState } from 'react';
import { motion } from 'framer-motion';

const STEPS = ['基本信息', '选择方案', '确认提交'];

/**
 * 向导导航
 * 上一步/下一步切换向导步骤，顶部进度条填充，步骤圆点依次点亮
 */
export default function WizardNav() {
  const [step, setStep] = useState(0);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex w-full max-w-xs items-center gap-2">
        {STEPS.map((s, i) => (
          <button key={s} type="button" onClick={() => setStep(i)} className="flex flex-1 flex-col items-center gap-1.5">
            <span
              className={
                'grid h-7 w-7 place-items-center rounded-full text-xs font-bold transition-colors ' +
                (i <= step ? 'bg-sky-600 text-white' : 'bg-neutral-200 text-neutral-500')
              }
            >
              {i < step ? '✓' : i + 1}
            </span>
            <span className={'text-[11px] ' + (i === step ? 'font-semibold text-neutral-900' : 'text-neutral-500')}>{s}</span>
          </button>
        ))}
      </div>
      <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-neutral-200">
        <motion.div
          className="h-full rounded-full bg-sky-600"
          animate={{ width: ((step + 1) / STEPS.length) * 100 + '%' }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
        />
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-600 active:scale-95 disabled:opacity-40"
        >
          上一步
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
          disabled={step === STEPS.length - 1}
          className="rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white active:scale-95 disabled:opacity-40"
        >
          下一步
        </button>
      </div>
    </div>
  );
}
