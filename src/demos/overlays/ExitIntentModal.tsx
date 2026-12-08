import { useRef, useState, type MouseEvent } from 'react';

/**
 * 退出挽留弹窗
 * 鼠标从容器顶部移出（退出意图）时弹窗 220ms 内从上方 12px 下滑淡入，
 * 带 10 元挽留券；点「再逛逛」关闭并重新布防，点「领券离开」领取后关闭
 */
export default function ExitIntentModal() {
  const [open, setOpen] = useState(false);
  const [armed, setArmed] = useState(true);
  const [claimed, setClaimed] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const onLeave = (e: MouseEvent<HTMLDivElement>) => {
    if (!armed || open) return;
    const rect = boxRef.current?.getBoundingClientRect();
    if (rect && e.clientY <= rect.top + 8) {
      setOpen(true);
      setArmed(false);
    }
  };

  const close = () => setOpen(false);
  const rearm = () => {
    setOpen(false);
    setClaimed(false);
    setArmed(true);
  };

  return (
    <div
      ref={boxRef}
      onMouseLeave={onLeave}
      className="relative flex h-full flex-col items-center justify-center overflow-hidden"
    >
      <div className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-3 text-center">
        <p className="text-sm font-medium text-neutral-700">把鼠标从顶部移出这个区域试试</p>
        <p className="mt-1 text-xs text-neutral-400">检测到退出意图时会弹出挽留优惠</p>
      </div>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setArmed(false);
        }}
        className="mt-3 rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        模拟鼠标移出
      </button>
      {!armed && !open && (
        <button type="button" onClick={rearm} className="mt-2 text-xs text-sky-600 underline">
          重新布防
        </button>
      )}

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-72 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 text-center shadow-2xl transition-all duration-[220ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none -translate-y-3 scale-95 opacity-0'}`}
      >
        <p className="text-3xl">🎁</p>
        <p className="mt-2 text-sm font-semibold">先别走！送你一张 ¥10 券</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500">新客专享，无门槛立减，离开页面后就领不到啦。</p>
        <button
          type="button"
          onClick={() => {
            setClaimed(true);
            setTimeout(close, 900);
          }}
          className="mt-4 w-full rounded-lg bg-rose-500 py-2 text-xs font-semibold text-white"
        >
          {claimed ? '✓ 已领取 ¥10' : '领券再走'}
        </button>
        <button type="button" onClick={close} className="mt-2 w-full py-1 text-xs text-neutral-400">
          不用了，再逛逛
        </button>
      </div>
    </div>
  );
}
