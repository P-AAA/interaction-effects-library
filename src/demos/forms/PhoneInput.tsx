import { useState } from 'react';

/**
 * 电话号码输入
 * 左侧区号下拉 + 右侧号码输入，号码按 3-4-4 自动分组
 */
const CODES = [
  { code: '+86', label: '中国大陆' },
  { code: '+852', label: '中国香港' },
  { code: '+886', label: '中国台湾' },
  { code: '+1', label: '美国' },
  { code: '+81', label: '日本' },
];

export default function PhoneInput() {
  const [area, setArea] = useState(CODES[0].code);
  const [number, setNumber] = useState('');

  const digits = number.replace(/\D/g, '').slice(0, 11);
  const grouped = digits.replace(/(\d{3})(\d{0,4})(\d{0,4})/, (_, a, b, c) =>
    [a, b, c].filter(Boolean).join(' '),
  );
  const valid = digits.length === 11;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="flex w-full max-w-xs items-center gap-2">
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          aria-label="国家区号"
          className="shrink-0 rounded-xl border border-neutral-300 bg-white px-2 py-2.5 text-sm outline-none transition focus:border-sky-500"
        >
          {CODES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code} {c.label}
            </option>
          ))}
        </select>
        <input
          value={grouped}
          onChange={(e) => setNumber(e.target.value)}
          inputMode="tel"
          placeholder="输入 11 位手机号"
          className={
            'min-w-0 flex-1 rounded-xl border bg-white px-3 py-2.5 text-sm tabular-nums outline-none transition ' +
            (number && !valid
              ? 'border-red-400 ring-2 ring-red-100'
              : valid
                ? 'border-green-500 ring-2 ring-green-100'
                : 'border-neutral-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200')
          }
        />
      </div>
      <p className="text-xs text-neutral-500">
        {valid ? '✓ 号码格式正确：' + area + ' ' + grouped : '已输入 ' + digits.length + ' / 11 位'}
      </p>
    </div>
  );
}
