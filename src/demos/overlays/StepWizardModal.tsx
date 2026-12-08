import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 分步引导弹窗
 * 3 步表单：每步内容 200ms 内横向滑动切换，顶部进度条同步加宽；
 * 最后一步提交后切换为完成态
 */
export default function StepWizardModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const steps = [
    { title: '基本信息', body: '填写项目名称与一句话介绍。' },
    { title: '选择模板', body: '从空白、博客、作品集里选一个起点。' },
    { title: '邀请成员', body: '输入同事邮箱，邀请他们一起协作。' },
  ];

  const close = () => {
    setOpen(false);
    setStep(0);
    setDone(false);
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          新建向导
        </button>
        <p className="text-xs text-neutral-500">分步弹窗 · 3 步完成创建</p>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="absolute inset-0 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={close}
            />
            <motion.div
              className="absolute left-1/2 top-1/2 w-64 overflow-hidden rounded-2xl bg-white shadow-2xl"
              initial={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.94, x: '-50%', y: '-50%' }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="h-1 bg-neutral-100">
                <motion.div
                  className="h-full bg-neutral-900"
                  animate={{ width: done ? '100%' : ((step + 1) / 3) * 100 + '%' }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <div className="p-4">
                {done ? (
                  <div className="py-3 text-center">
                    <p className="text-2xl">✓</p>
                    <p className="mt-2 text-sm font-semibold">创建完成</p>
                    <p className="mt-1 text-xs text-neutral-500">向导已走完 3 步，项目已就绪。</p>
                    <button
                      type="button"
                      onClick={close}
                      className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-medium text-white"
                    >
                      开始使用
                    </button>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="text-[11px] text-neutral-400">第 {step + 1} 步 / 共 3 步</p>
                      <p className="mt-1 text-sm font-semibold">{steps[step].title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-neutral-500">{steps[step].body}</p>
                      <input
                        placeholder="在这一步输入内容…"
                        className="mt-3 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-neutral-900"
                      />
                    </motion.div>
                  </AnimatePresence>
                )}
                {!done && (
                  <div className="mt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => (step === 0 ? close() : setStep(step - 1))}
                      className="rounded-lg px-3 py-2 text-xs text-neutral-500"
                    >
                      {step === 0 ? '取消' : '← 上一步'}
                    </button>
                    <button
                      type="button"
                      onClick={() => (step === 2 ? setDone(true) : setStep(step + 1))}
                      className="rounded-lg bg-neutral-900 px-4 py-2 text-xs font-medium text-white"
                    >
                      {step === 2 ? '完成创建' : '下一步 →'}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
