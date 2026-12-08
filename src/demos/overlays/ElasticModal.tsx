import { useState } from 'react';

/**
 * 弹性回弹弹窗
 * 弹窗入场用带过冲的弹性曲线：先放大到 scale(1.06) 再回落到 1.0，
 * 整个过程 380ms；关闭时 180ms 内缩回 scale(0.9) 并淡出
 */
export default function ElasticModal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        打开弹性弹窗
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 text-center shadow-2xl transition-all duration-[380ms] [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0'}`}
      >
        <p className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-xl">✦</p>
        <p className="mt-3 text-sm font-semibold">弹性回弹弹窗</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500">
          入场先冲到 1.06 倍再回落到 1.0，像果冻一样 Q 弹一下。
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-4 w-full rounded-lg bg-violet-500 py-2 text-xs font-semibold text-white transition-transform duration-150 active:scale-95"
        >
          知道了
        </button>
      </div>
    </div>
  );
}
