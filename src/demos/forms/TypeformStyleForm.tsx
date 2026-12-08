import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const QUESTIONS = [
  { key: 'name', label: '你叫什么名字？', placeholder: '输入你的名字' },
  { key: 'role', label: '你目前的职业是？', placeholder: '如：产品经理' },
  { key: 'goal', label: '今年最想实现的目标？', placeholder: '一句话描述' },
];

/**
 * 问答式表单
 * 一次只问一题，卡片从右侧滑入，顶部进度条随回答推进
 */
export default function TypeformStyleForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(['', '', '']);
  const [done, setDone] = useState(false);
  const q = QUESTIONS[step];

  function next() {
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  }

  function restart() {
    setAnswers(['', '', '']);
    setStep(0);
    setDone(false);
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-neutral-200">
          <motion.div
            animate={{ width: done ? '100%' : ((step + (answers[step] ? 1 : 0)) / QUESTIONS.length) * 100 + '%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="h-full rounded-full bg-sky-500"
          />
        </div>
        {done ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"
          >
            <p className="text-sm font-semibold text-neutral-900">✓ 已完成，谢谢 {answers[0] || '你'}！</p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-500">
              职业：{answers[1] || '未填'} · 目标：{answers[2] || '未填'}
            </p>
            <button
              type="button"
              onClick={restart}
              className="mt-3 rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white transition-transform duration-150 active:scale-95"
            >
              再答一次
            </button>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -48 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"
            >
              <p className="text-xs text-neutral-400">
                第 {step + 1} / {QUESTIONS.length} 题
              </p>
              <p className="mt-1 text-sm font-semibold text-neutral-900">{q.label}</p>
              <input
                value={answers[step]}
                onChange={(e) => {
                  const nextAnswers = [...answers];
                  nextAnswers[step] = e.target.value;
                  setAnswers(nextAnswers);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && answers[step].trim()) next();
                }}
                placeholder={q.placeholder}
                className="mt-3 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-sky-500"
              />
              <div className="mt-3 flex justify-between">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => setStep(step - 1)}
                  className="rounded-full px-3 py-1.5 text-xs font-medium text-neutral-500 transition-colors hover:bg-neutral-100 disabled:opacity-30"
                >
                  ← 上一题
                </button>
                <button
                  type="button"
                  disabled={!answers[step].trim()}
                  onClick={next}
                  className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white transition-all duration-150 active:scale-95 disabled:opacity-30"
                >
                  {step === QUESTIONS.length - 1 ? '提交 ✓' : '下一题 →'}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
      <p className="text-xs text-neutral-500">一次一题 · 卡片 250ms 从右侧滑入，进度条同步推进</p>
    </div>
  );
}
