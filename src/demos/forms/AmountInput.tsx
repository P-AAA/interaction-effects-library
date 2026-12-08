import { useState } from 'react';

/**
 * 金额输入框
 * 输入数字实时按千分位分组，带 ¥ 前缀，超限标红提示
 */
const MAX = 100000;

export default function AmountInput() {
  const [raw, setRaw] = useState('12800');

  const digits = raw.replace(/\D/g, '').slice(0, 7);
  const num = digits ? Number(digits) : 0;
  const formatted = num.toLocaleString('en-US');
  const over = num > MAX;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div
          className={
            'flex items-center gap-1 rounded-xl border bg-white px-3 py-2.5 transition ' +
            (over
              ? 'border-red-400 ring-2 ring-red-100'
              : 'border-neutral-300 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200')
          }
        >
          <span className="text-sm font-semibold text-neutral-500">¥</span>
          <input
            value={digits}
            onChange={(e) => setRaw(e.target.value)}
            inputMode="numeric"
            placeholder="输入金额"
            className="min-w-0 flex-1 text-sm tabular-nums outline-none"
          />
          <span className="text-xs text-neutral-400">CNY</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className={over ? 'font-medium text-red-500' : 'text-neutral-500'}>
            {over ? '超出单笔上限 ¥100,000' : '格式化后：¥' + formatted}
          </span>
          <span className="text-neutral-400 tabular-nums">大写：{num > 0 ? '见下方' : '—'}</span>
        </div>
        <p className="mt-2 rounded-lg bg-neutral-100 px-3 py-2 text-center text-sm font-medium tabular-nums text-neutral-800">
          ¥{formatted}
        </p>
      </div>
    </div>
  );
}
