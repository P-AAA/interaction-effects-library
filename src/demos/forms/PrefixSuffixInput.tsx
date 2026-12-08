import { useState } from 'react';

/**
 * 前后缀输入框
 * 前缀固定显示域名或货币符号，后缀带单位切换，输入区自动适配宽度
 */
const UNITS = ['cm', 'm', 'km'];

export default function PrefixSuffixInput() {
  const [url, setUrl] = useState('my-site');
  const [length, setLength] = useState('180');
  const [unit, setUnit] = useState(UNITS[0]);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs space-y-3">
        <div className="flex items-center overflow-hidden rounded-xl border border-neutral-300 bg-white transition focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200">
          <span className="bg-neutral-100 px-3 py-2.5 text-sm text-neutral-500">https://</span>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value.replace(/[^a-zA-Z0-9-]/g, ''))}
            placeholder="输入域名"
            className="min-w-0 flex-1 px-2 py-2.5 text-sm outline-none"
          />
          <span className="bg-neutral-100 px-3 py-2.5 text-sm text-neutral-500">.com</span>
        </div>
        <div className="flex items-center overflow-hidden rounded-xl border border-neutral-300 bg-white transition focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-200">
          <span className="bg-neutral-100 px-3 py-2.5 text-sm text-neutral-500">身高</span>
          <input
            value={length}
            onChange={(e) => setLength(e.target.value.replace(/\D/g, '').slice(0, 4))}
            inputMode="numeric"
            placeholder="输入数字"
            className="min-w-0 flex-1 px-2 py-2.5 text-sm tabular-nums outline-none"
          />
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            aria-label="长度单位"
            className="bg-neutral-100 px-2 py-2.5 text-sm text-neutral-600 outline-none"
          >
            {UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p className="text-xs text-neutral-500">
        网址：https://{url || '…'}
        .com · 身高：{length || '—'}
        {unit}
      </p>
    </div>
  );
}
