import { useState } from 'react';

/**
 * 旋转进入弹窗
 * 弹窗入场时从 rotate(-10deg) + scale(0.85) 旋转回正并放大到原位，
 * 350ms 内完成，缓动 cubic-bezier(0.22, 1, 0.36, 1)；关闭时反向转回
 */
export default function RotateModal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        打开旋转弹窗
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 text-center shadow-2xl transition-all duration-[350ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open ? 'rotate-0 scale-100 opacity-100' : 'pointer-events-none -rotate-12 scale-[0.85] opacity-0'}`}
      >
        <p className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-xl">↻</p>
        <p className="mt-3 text-sm font-semibold">旋转进入弹窗</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500">
          入场时带 -12° 倾斜旋转回正，像一张卡片被轻轻甩到桌面上。
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-semibold text-white"
        >
          收起
        </button>
      </div>
    </div>
  );
}
