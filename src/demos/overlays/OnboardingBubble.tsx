import { useState } from 'react';

const STEPS = [
  { target: '搜索框', text: '先在这里输入你想找的效果关键词，支持中文和英文。' },
  { target: '分类栏', text: '按一级分类浏览：按钮、卡片、覆盖层等 8 大类。' },
  { target: '收藏星', text: '点星星收藏喜欢的效果，随时在「我的收藏」里查看。' },
];

/**
 * 引导气泡
 * 点击「开始引导」后气泡依次指向三个功能区，每步 220ms 内从下方 8px
 * 上浮淡入切换，当前目标带高亮描边；点「下一步」推进，第三步变为「完成」
 */
export default function OnboardingBubble() {
  const [step, setStep] = useState(-1);
  const active = step >= 0 && step < STEPS.length;

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <div className="w-72 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div
          className={`flex items-center gap-2 rounded-lg border px-3 py-2 transition-all duration-200 ${step === 0 ? 'border-sky-400 ring-2 ring-sky-200' : 'border-neutral-200'}`}
        >
          <span className="text-sm">🔍</span>
          <span className="text-xs text-neutral-400">搜索效果…</span>
        </div>
        <div className="mt-3 flex gap-2">
          {['按钮', '卡片', '覆盖层'].map((c, i) => (
            <span
              key={c}
              className={`rounded-full px-3 py-1 text-xs transition-all duration-200 ${step === 1 && i === 2 ? 'bg-neutral-900 text-white ring-2 ring-sky-200' : 'bg-neutral-100 text-neutral-600'}`}
            >
              {c}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-neutral-50 px-3 py-2">
          <span className="text-xs text-neutral-500">弹窗缩放进入</span>
          <span
            className={`text-base transition-all duration-200 ${step === 2 ? 'scale-125 text-amber-400' : 'text-neutral-300'}`}
          >
            ★
          </span>
        </div>
      </div>

      <div
        className={`mt-4 w-72 rounded-xl bg-neutral-900 p-3 text-white shadow-xl transition-all duration-[220ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${active ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'}`}
      >
        {active && (
          <>
            <p className="text-xs font-semibold">
              {step + 1} / {STEPS.length} · {STEPS[step].target}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-neutral-300">{STEPS[step].text}</p>
            <div className="mt-2 flex items-center justify-between">
              <div className="flex gap-1">
                {STEPS.map((_, i) => (
                  <span key={i} className={`h-1.5 w-4 rounded-full ${i === step ? 'bg-white' : 'bg-white/30'}`} />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-neutral-900"
              >
                {step === STEPS.length - 1 ? '完成引导' : '下一步 →'}
              </button>
            </div>
          </>
        )}
      </div>

      {!active && (
        <button
          type="button"
          onClick={() => setStep(0)}
          className="mt-4 rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          开始新手引导
        </button>
      )}
    </div>
  );
}
