import { useState } from 'react';
import { motion } from 'framer-motion';

const STEPS = ['填写信息', '确认订单', '在线支付', '完成'];

/**
 * 垂直步骤器
 * 点击步骤竖向跳转，左侧竖线填充到当前步，已完成步骤显示 ✓
 */
export default function VerticalStepper() {
  const [step, setStep] = useState(1);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative flex flex-col gap-4">
        <div className="absolute bottom-4 left-[15px] top-4 w-0.5 bg-neutral-200" />
        <motion.div
          className="absolute left-[15px] top-4 w-0.5 bg-emerald-500"
          animate={{ height: (step / (STEPS.length - 1)) * 100 + '%' }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          style={{ maxHeight: 'calc(100% - 32px)' }}
        />
        {STEPS.map((s, i) => (
          <button key={s} type="button" onClick={() => setStep(i)} className="relative z-10 flex items-center gap-3">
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
            <span className={'text-sm ' + (i === step ? 'font-semibold text-neutral-900' : 'text-neutral-500')}>{s}</span>
          </button>
        ))}
      </div>
      <p className="text-xs text-neutral-500">当前步骤：{STEPS[step]}</p>
    </div>
  );
}
