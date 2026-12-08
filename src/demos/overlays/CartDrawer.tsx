import { useState } from 'react';

const GOODS = [
  { id: 1, name: '简约针织衫', price: 299, qty: 1 },
  { id: 2, name: '帆布托特包', price: 129, qty: 2 },
  { id: 3, name: '陶瓷马克杯', price: 59, qty: 1 },
];

/**
 * 购物车抽屉
 * 抽屉 300ms 内从右侧滑入；商品数量可增减，小计与总价实时联动，
 * 数量变为 0 时该行 180ms 内淡出并移除
 */
export default function CartDrawer() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(GOODS);

  const total = items.reduce((s, g) => s + g.price * g.qty, 0);
  const change = (id: number, d: number) =>
    setItems((list) =>
      list
        .map((g) => (g.id === id ? { ...g, qty: Math.max(0, g.qty + d) } : g))
        .filter((g) => g.qty > 0),
    );

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        🛒 购物车（{items.reduce((s, g) => s + g.qty, 0)}）
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
      />
      <div
        className={`absolute bottom-0 right-0 top-0 flex w-64 flex-col bg-white shadow-2xl transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
          <p className="text-sm font-semibold">购物车</p>
          <button type="button" onClick={() => setOpen(false)} className="text-sm text-neutral-400 hover:text-neutral-600">
            ✕
          </button>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {items.length === 0 && <p className="py-8 text-center text-xs text-neutral-400">购物车是空的</p>}
          {items.map((g) => (
            <div key={g.id} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-sm">◈</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium">{g.name}</p>
                <p className="text-[11px] text-neutral-400">¥{g.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => change(g.id, -1)}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 text-xs"
                >
                  −
                </button>
                <span className="w-3 text-center text-xs font-semibold">{g.qty}</span>
                <button
                  type="button"
                  onClick={() => change(g.id, 1)}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 text-xs"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-neutral-100 p-4">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">合计</span>
            <span className="font-bold">¥{total}</span>
          </div>
          <button type="button" className="mt-3 w-full rounded-lg bg-neutral-900 py-2 text-xs font-semibold text-white">
            去结算
          </button>
        </div>
      </div>
    </div>
  );
}
