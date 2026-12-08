import { useState } from 'react';

/**
 * 嵌套抽屉
 * 第一层抽屉 300ms 内从右侧滑入；点「查看详情」后第二层抽屉 280ms 内
 * 再向左滑出并盖在第一层之上，形成层叠；关闭第二层回到第一层
 */
export default function NestedDrawer() {
  const [first, setFirst] = useState(false);
  const [second, setSecond] = useState(false);

  const closeAll = () => {
    setSecond(false);
    setFirst(false);
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setFirst(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        打开订单抽屉
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${first ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={closeAll}
      />
      <div
        className={`absolute bottom-0 right-0 top-0 w-60 bg-white shadow-2xl transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${first ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
          <p className="text-sm font-semibold">订单 #20261208</p>
          <button type="button" onClick={closeAll} className="text-sm text-neutral-400 hover:text-neutral-600">
            ✕
          </button>
        </div>
        <div className="space-y-2 p-4 text-xs leading-relaxed text-neutral-600">
          <p>简约针织衫 × 1 · ¥299</p>
          <p>帆布托特包 × 1 · ¥129</p>
          <p className="text-neutral-400">下单时间 2026-12-08 10:24</p>
          <p className="text-neutral-400">状态：已发货</p>
        </div>
        <button
          type="button"
          onClick={() => setSecond(true)}
          className="mx-4 rounded-lg bg-neutral-900 px-4 py-2 text-xs font-semibold text-white"
        >
          查看物流详情 →
        </button>
      </div>

      <div
        className={`absolute bottom-0 right-0 top-0 w-52 bg-white shadow-2xl transition-transform duration-[280ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${second ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
          <p className="text-sm font-semibold">物流详情</p>
          <button type="button" onClick={() => setSecond(false)} className="text-sm text-neutral-400 hover:text-neutral-600">
            ✕
          </button>
        </div>
        <div className="space-y-4 p-4">
          {[
            { t: '已签收', d: '12-08 15:32 · 北京', done: true },
            { t: '运输中', d: '12-08 08:10 · 已到达北京分拨中心', done: true },
            { t: '已揽收', d: '12-07 18:02 · 上海仓', done: true },
          ].map((s) => (
            <div key={s.t} className="flex gap-3">
              <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${s.done ? 'bg-emerald-500' : 'bg-neutral-300'}`} />
              <div>
                <p className="text-xs font-medium">{s.t}</p>
                <p className="text-[11px] text-neutral-400">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setSecond(false)}
          className="mx-4 rounded-lg bg-neutral-100 px-4 py-2 text-xs font-semibold text-neutral-700"
        >
          ← 返回订单
        </button>
      </div>
    </div>
  );
}
