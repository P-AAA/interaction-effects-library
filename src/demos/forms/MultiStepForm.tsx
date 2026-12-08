import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 分步表单
 * 三步依次填写，顶部进度条随步骤推进，下一步前校验当前步
 */
const STEPS = ['基本信息', '联系方式', '完成确认'];

export default function MultiStepForm() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const next = () => {
    if (step === 0 && name.trim().length < 2) {
      setError('姓名至少 2 个字符');
      return;
    }
    if (step === 1 && phone.replace(/\D/g, '').length !== 11) {
      setError('手机号需为 11 位');
      return;
    }
    setError('');
    setStep((s) => Math.min(2, s + 1));
  };

  const inputCls =
    'w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200';

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="mb-4 flex items-center">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <span
                  className={
                    'flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition ' +
                    (i < step
                      ? 'bg-green-500 text-white'
                      : i === step
                        ? 'bg-sky-500 text-white'
                        : 'bg-neutral-200 text-neutral-500')
                  }
                >
                  {i < step ? '✓' : i + 1}
                </span>
                <span className={'text-[11px] ' + (i === step ? 'font-medium text-neutral-900' : 'text-neutral-400')}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className="mx-1 mb-5 h-0.5 flex-1 rounded bg-neutral-200">
                  <motion.div
                    animate={{ width: i < step ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                    className="h-full rounded bg-green-500"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.2 }}
          >
            {step === 0 && (
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="输入姓名" className={inputCls} />
            )}
            {step === 1 && (
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
                inputMode="tel"
                placeholder="输入 11 位手机号"
                className={inputCls}
              />
            )}
            {step === 2 && (
              <div className="rounded-xl bg-green-50 px-4 py-3 text-center text-sm text-green-700">
                ✓ 提交成功：{name} · {phone}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        <p className="mt-2 h-4 text-xs text-red-500">{error}</p>
        <div className="mt-1 flex gap-2">
          <button
            type="button"
            onClick={() => {
              setError('');
              setStep((s) => Math.max(0, s - 1));
            }}
            disabled={step === 0}
            className="flex-1 rounded-full border border-neutral-300 bg-white py-2 text-sm text-neutral-700 transition disabled:opacity-40 active:scale-95"
          >
            上一步
          </button>
          {step < 2 ? (
            <button
              type="button"
              onClick={next}
              className="flex-1 rounded-full bg-sky-500 py-2 text-sm font-semibold text-white transition active:scale-95"
            >
              下一步
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setName('');
                setPhone('');
              }}
              className="flex-1 rounded-full bg-neutral-900 py-2 text-sm font-semibold text-white transition active:scale-95"
            >
              重新填写
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
