import { useState } from 'react';

/**
 * 信用卡号输入
 * 每 4 位自动加空格分组，并按卡号前缀识别卡组织
 */
export default function CreditCardInput() {
  const [raw, setRaw] = useState('');

  const digits = raw.replace(/\D/g, '').slice(0, 16);
  const grouped = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  const brand = digits.startsWith('4')
    ? 'Visa'
    : digits.startsWith('5')
      ? 'Mastercard'
      : digits.startsWith('62')
        ? '银联'
        : digits.startsWith('3')
          ? 'Amex'
          : '未知卡组织';

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-900 p-4 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs text-neutral-300">信用卡</span>
            <span className="rounded-md bg-white/15 px-2 py-0.5 text-xs font-semibold">{brand}</span>
          </div>
          <p className="mt-4 text-lg font-semibold tracking-widest tabular-nums">
            {grouped || '•••• •••• •••• ••••'}
          </p>
          <p className="mt-3 text-xs text-neutral-400">持卡人 · CARD HOLDER</p>
        </div>
        <input
          value={grouped}
          onChange={(e) => setRaw(e.target.value)}
          inputMode="numeric"
          placeholder="输入 16 位卡号，自动按 4 位分组"
          className="mt-3 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm tabular-nums outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />
      </div>
      <p className="text-xs text-neutral-500">
        已输入 {digits.length} / 16 位 · 试试以 4 或 5 开头
      </p>
    </div>
  );
}
