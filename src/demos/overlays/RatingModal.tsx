import { useState } from 'react';

/**
 * 评分弹窗
 * 点击打开后弹窗 200ms 内缩放淡入；悬停星星实时点亮到对应颗数，
 * 点击选中后星星 150ms 内逐颗错开 30ms 弹起；提交后切换为感谢状态
 */
export default function RatingModal() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const [rated, setRated] = useState(0);
  const [done, setDone] = useState(false);
  const active = hover || rated;

  const close = () => {
    setOpen(false);
    setDone(false);
    setRated(0);
    setHover(0);
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        给这次体验打分
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 text-center shadow-2xl transition-all duration-200 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0'}`}
      >
        {done ? (
          <>
            <p className="text-3xl">🎉</p>
            <p className="mt-2 text-sm font-semibold">感谢你的 {rated} 星评价！</p>
            <p className="mt-1 text-xs text-neutral-500">你的反馈会帮助我们做得更好。</p>
            <button
              type="button"
              onClick={close}
              className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-semibold text-white"
            >
              完成
            </button>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold">这次体验怎么样？</p>
            <p className="mt-1 text-xs text-neutral-500">点亮星星告诉我们你的感受</p>
            <div className="mt-4 flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`${n} 星`}
                  onMouseEnter={() => setHover(n)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRated(n)}
                  style={{ transitionDelay: `${(n - 1) * 30}ms` }}
                  className={`text-2xl transition-all duration-150 ${n <= active ? 'scale-110 text-amber-400' : 'scale-100 text-neutral-200'}`}
                >
                  ★
                </button>
              ))}
            </div>
            <p className="mt-2 h-4 text-xs text-neutral-400">
              {active === 5 ? '非常棒！' : active === 4 ? '很不错' : active === 3 ? '还不错' : active >= 1 ? '有待改进' : '请选择星级'}
            </p>
            <button
              type="button"
              disabled={rated === 0}
              onClick={() => setDone(true)}
              className="mt-3 w-full rounded-lg bg-neutral-900 py-2 text-xs font-semibold text-white disabled:opacity-40"
            >
              提交评价
            </button>
          </>
        )}
      </div>
    </div>
  );
}
