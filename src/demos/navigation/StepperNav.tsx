import { useState } from 'react';
import { motion } from 'framer-motion';

const STEPS = ['填写信息', '确认订单', '支付', '完成'];

/**
 * 步骤导航
 * 点击步骤：进度线在 350ms 内以 ease-in-out 填充到该步，
 * 已完成步骤变绿并显示 ✓，当前步骤圆点放大
 */
export default function StepperNav() {
  const [step, setStep] = useState(1);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6">
      <div className="relative flex w-full max-w-sm items-start justify-between">
        <div className="absolute left-4 right-4 top-4 h-0.5 bg-neutral-200" />
        <motion.div
          animate={{ width: (step / (STEPS.length - 1)) * 100 + '%' }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="absolute left-4 top-4 h-0.5 max-w-[calc(100%-2rem)] bg-emerald-500"
        />
        {STEPS.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => setStep(i)}
            className="relative z-10 flex w-16 flex-col items-center gap-1.5"
          >
            <motion.span
              animate={{ scale: step === i ? 1.15 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className={
                'flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ring-4 ring-white transition-colors ' +
                (i < step
                  ? 'bg-emerald-500 text-white'
                  : i === step
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-200 text-neutral-500')
              }
            >
              {i < step ? '✓' : i + 1}
            </motion.span>
            <span
              className={
                'text-center text-[11px] leading-tight ' +
                (i === step ? 'font-semibold text-neutral-900' : 'text-neutral-500')
              }
            >
              {s}
            </span>
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        第 {step + 1} 步：{STEPS[step]} · 点击任意步骤跳转
      </p>
    </div>
  );
}
