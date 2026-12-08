import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * 引导蒙层
 * 点击开始后蒙层淡入，聚光框（透明底 + 9999px 阴影）框住目标，
 * 点「下一步」聚光框 300ms 平滑移动到下一个目标，共 3 步
 */
export default function GuideMask() {
  const [step, setStep] = useState(-1);
  const spots = [
    { label: '搜索框', tip: '在这里按关键词搜索 50 个动效案例', x: '18%', y: '22%', w: 150, h: 34 },
    { label: '分类栏', tip: '按一级分类筛选：按钮、覆盖层、手势…', x: '12%', y: '52%', w: 110, h: 34 },
    { label: '收藏按钮', tip: '点星标把喜欢的效果收进收藏夹', x: '58%', y: '78%', w: 120, h: 34 },
  ];
  const active = step >= 0 ? spots[step] : null;

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="flex h-full flex-col items-center justify-center gap-3">
        <div className="relative h-40 w-72 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
          <div className="h-8 w-36 rounded-lg bg-white shadow-sm" style={{ position: 'absolute', left: '18%', top: '22%' }} />
          <div className="h-8 w-24 rounded-lg bg-white shadow-sm" style={{ position: 'absolute', left: '12%', top: '52%' }} />
          <div className="h-8 w-28 rounded-lg bg-white shadow-sm" style={{ position: 'absolute', left: '58%', top: '78%' }} />
          <p className="absolute bottom-2 right-3 text-[11px] text-neutral-400">模拟页面</p>
        </div>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          开始新手引导
        </button>
      </div>

      <AnimatePresence>
        {active && (
          <>
            <motion.div
              className="absolute z-10 rounded-xl border-2 border-sky-400"
              style={{ left: active.x, top: active.y, width: active.w, height: active.h, boxShadow: '0 0 0 9999px rgba(0,0,0,0.55)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="absolute bottom-4 left-1/2 z-20 w-64 -translate-x-1/2 rounded-xl bg-white p-3 shadow-2xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
            >
              <p className="text-xs font-semibold">
                {step + 1} / 3 · {active.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">{active.tip}</p>
              <div className="mt-3 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(-1)}
                  className="rounded-lg px-2 py-1.5 text-xs text-neutral-400"
                >
                  跳过
                </button>
                <button
                  type="button"
                  onClick={() => setStep(step >= 2 ? -1 : step + 1)}
                  className="rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white"
                >
                  {step >= 2 ? '完成引导' : '下一步 →'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
