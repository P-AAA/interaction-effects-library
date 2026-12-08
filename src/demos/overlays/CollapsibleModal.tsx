import { useState } from 'react';

/**
 * 折叠弹窗
 * 弹窗 200ms 内缩放淡入；点标题栏右侧折叠钮后内容区 300ms 内收起，
 * 只留标题栏，箭头旋转 180°；再点一次 300ms 内展开回原高
 */
export default function CollapsibleModal() {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const close = () => {
    setOpen(false);
    setCollapsed(false);
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        打开可折叠弹窗
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-72 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-200 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0'}`}
      >
        <div className="flex items-center justify-between px-5 py-3">
          <p className="text-sm font-semibold">本周数据报告</p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              aria-label={collapsed ? '展开' : '折叠'}
              className={`flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 text-xs text-neutral-600 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`}
            >
              ▾
            </button>
            <button
              type="button"
              onClick={close}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 text-xs text-neutral-600"
            >
              ✕
            </button>
          </div>
        </div>
        <div
          className={`transition-all duration-300 ease-in-out ${collapsed ? 'max-h-0 opacity-0' : 'max-h-72 opacity-100'}`}
        >
          <div className="space-y-3 px-5 pb-5">
            <div className="flex items-center justify-between rounded-lg bg-neutral-50 px-3 py-2 text-xs">
              <span className="text-neutral-500">新增用户</span>
              <span className="font-bold">1,284 <span className="font-normal text-emerald-500">↑ 12%</span></span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-neutral-50 px-3 py-2 text-xs">
              <span className="text-neutral-500">订单量</span>
              <span className="font-bold">3,572 <span className="font-normal text-emerald-500">↑ 8%</span></span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-neutral-50 px-3 py-2 text-xs">
              <span className="text-neutral-500">转化率</span>
              <span className="font-bold">4.6% <span className="font-normal text-rose-500">↓ 0.3%</span></span>
            </div>
            <p className="text-[11px] leading-relaxed text-neutral-400">
              数据截至 2026-12-07 24:00，折叠后只保留标题栏，方便先处理其他事情。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
