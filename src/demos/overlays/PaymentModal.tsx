import { useState } from 'react';

const METHODS = [
  { id: 'wechat', name: '微信支付', icon: '💬' },
  { id: 'alipay', name: '支付宝', icon: '💙' },
  { id: 'card', name: '银行卡 · 尾号 6688', icon: '💳' },
];

/**
 * 支付确认弹窗
 * 弹窗 220ms 内缩放淡入；支付方式单选切换时 150ms 内边框变黑并出现对勾；
 * 点「确认支付」后按钮 1.2s 内转圈加载，随后切换为支付成功对勾态
 */
export default function PaymentModal() {
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState('wechat');
  const [phase, setPhase] = useState<'idle' | 'paying' | 'done'>('idle');

  const close = () => {
    setOpen(false);
    setPhase('idle');
  };

  const pay = () => {
    setPhase('paying');
    window.setTimeout(() => setPhase('done'), 1200);
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        支付 ¥128.00
      </button>

      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-72 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 shadow-2xl transition-all duration-[220ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0'}`}
      >
        {phase === 'done' ? (
          <div className="py-3 text-center">
            <p className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl text-emerald-600">✓</p>
            <p className="mt-3 text-sm font-semibold">支付成功</p>
            <p className="mt-1 text-xs text-neutral-500">已支付 ¥128.00 · 订单号 20261208001</p>
            <button
              type="button"
              onClick={close}
              className="mt-4 w-full rounded-lg bg-neutral-900 py-2 text-xs font-semibold text-white"
            >
              完成
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">确认支付</p>
              <button type="button" onClick={close} className="text-sm text-neutral-400 hover:text-neutral-600">
                ✕
              </button>
            </div>
            <p className="mt-3 text-center text-2xl font-bold">¥128.00</p>
            <p className="text-center text-[11px] text-neutral-400">年度会员 · 2026-12-08 至 2027-12-08</p>
            <div className="mt-4 space-y-2">
              {METHODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-xs transition-all duration-150 ${method === m.id ? 'border-neutral-900 bg-neutral-50' : 'border-neutral-200 hover:border-neutral-300'}`}
                >
                  <span className="text-base">{m.icon}</span>
                  <span className="flex-1 font-medium">{m.name}</span>
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border text-[10px] text-white transition-all duration-150 ${method === m.id ? 'border-neutral-900 bg-neutral-900 scale-100' : 'border-neutral-300 scale-90'}`}
                  >
                    {method === m.id ? '✓' : ''}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={pay}
              disabled={phase === 'paying'}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-900 py-2.5 text-xs font-semibold text-white disabled:opacity-80"
            >
              {phase === 'paying' && (
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              )}
              {phase === 'paying' ? '支付中…' : '确认支付 ¥128.00'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
