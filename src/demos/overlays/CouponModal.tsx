import { useState } from 'react';

/**
 * 优惠券弹窗
 * 弹窗从 scale(0.9) 弹簧放大入场；优惠券带虚线齿孔边，领取后 200ms 内
 * 翻转为已领取状态，按钮变绿并显示对勾，券面轻微上浮 4px
 */
export default function CouponModal() {
  const [open, setOpen] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const close = () => {
    setOpen(false);
    setClaimed(false);
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        查看我的优惠券
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-72 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 shadow-2xl transition-all duration-[250ms] [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0'}`}
      >
        <button
          type="button"
          onClick={close}
          className="absolute right-3 top-3 text-sm text-neutral-400 hover:text-neutral-600"
        >
          ✕
        </button>
        <p className="text-sm font-semibold">恭喜获得优惠券</p>
        <div
          className={`mt-3 flex items-center justify-between rounded-xl border border-dashed p-3 transition-all duration-200 ${claimed ? '-translate-y-1 border-emerald-300 bg-emerald-50' : 'border-amber-300 bg-amber-50'}`}
        >
          <div>
            <p className="text-lg font-bold text-amber-600">
              ¥20 <span className="text-xs font-normal text-neutral-500">满 ¥100 可用</span>
            </p>
            <p className="mt-0.5 text-[11px] text-neutral-500">全场通用 · 7 天内有效</p>
          </div>
          <span className="text-2xl">🎫</span>
        </div>
        <button
          type="button"
          onClick={() => setClaimed(true)}
          disabled={claimed}
          className={`mt-4 w-full rounded-lg py-2 text-xs font-semibold text-white transition-colors duration-200 ${claimed ? 'bg-emerald-500' : 'bg-amber-500 hover:bg-amber-600'}`}
        >
          {claimed ? '✓ 已领取，去使用' : '立即领取'}
        </button>
        {claimed && <p className="mt-2 text-center text-[11px] text-emerald-600">已放入你的卡包，下单时自动抵扣</p>}
      </div>
    </div>
  );
}
