import { useState } from 'react';

/**
 * 可最小化弹窗
 * 弹窗 220ms 内缩放淡入；点「最小化」后 260ms 内缩小并飞向右下角，
 * 收成一个小药丸浮钮，遮罩同步淡出；点浮钮 260ms 内恢复原位
 */
export default function MinimizableModal() {
  const [open, setOpen] = useState(false);
  const [min, setMin] = useState(false);

  const close = () => {
    setOpen(false);
    setMin(false);
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setMin(false);
        }}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        打开可最小化弹窗
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open && !min ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 shadow-2xl transition-all duration-[260ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open && !min ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0'}`}
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">正在播放：深夜电台</p>
          <button type="button" onClick={close} className="text-sm text-neutral-400 hover:text-neutral-600">
            ✕
          </button>
        </div>
        <div className="mt-3 h-2 rounded-full bg-neutral-100">
          <div className="h-full w-2/3 rounded-full bg-sky-500" />
        </div>
        <p className="mt-2 text-xs text-neutral-500">第 12 期 · 已播放 24:10 / 36:00</p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => setMin(true)}
            className="flex-1 rounded-lg bg-neutral-100 py-2 text-xs font-semibold text-neutral-700"
          >
            ─ 最小化
          </button>
          <button type="button" className="flex-1 rounded-lg bg-neutral-900 py-2 text-xs font-semibold text-white">
            ▶ 继续播放
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setMin(false)}
        className={`absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-neutral-900 py-2 pl-3 pr-4 text-xs font-medium text-white shadow-xl transition-all duration-[260ms] [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${open && min ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-3 scale-90 opacity-0'}`}
      >
        <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
        深夜电台 · 播放中
      </button>
    </div>
  );
}
