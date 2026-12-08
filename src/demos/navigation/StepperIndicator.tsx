import { useState } from 'react';
import { motion } from 'framer-motion';

const STEPS = ['选购', '下单', '支付', '完成'];

/**
 * 步骤指示器
 * 点击步骤跳转，进度线填充到该步，已完成显示 ✓，当前步放大高亮
 */
export default function StepperIndicator() {
  const [step, setStep] = useState(1);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="relative flex w-full max-w-sm justify-between">
        <div className="absolute inset-x-5 top-4 h-0.5 bg-neutral-200" />
        <motion.div
          className="absolute left-5 top-4 h-0.5 bg-emerald-500"
          animate={{ width: (step / (STEPS.length - 1)) * 100 + '%' }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          style={{ maxWidth: 'calc(100% - 40px)' }}
        />
        {STEPS.map((s, i) => (
          <button key={s} type="button" onClick={() => setStep(i)} className="relative z-10 flex w-16 flex-col items-center gap-1.5">
            <motion.span
              animate={step === i ? { scale: 1.15 } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className={
                'grid h-8 w-8 place-items-center rounded-full text-xs font-bold ring-4 ring-white ' +
                (i < step ? 'bg-emerald-500 text-white' : i === step ? 'bg-neutral-900 text-white' : 'bg-neutral-200 text-neutral-500')
              }
            >
              {i < step ? '✓' : i + 1}
            </motion.span>
            <span className={'text-[11px] ' + (i === step ? 'font-semibold text-neutral-900' : 'text-neutral-500')}>{s}</span>
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">当前步骤：{STEPS[step]}</p>
    </div>
  );
}
