import { useState } from 'react';

/**
 * 掩码输入框
 * 输入身份证号时中间 8 位实时显示为星号，仅首尾可见，聚焦才显示完整格式提示
 */
export default function MaskedInput() {
  const [raw, setRaw] = useState('110101199001011234');
  const [focused, setFocused] = useState(false);

  const digits = raw.replace(/\D/g, '').slice(0, 18);
  const masked =
    digits.length <= 6
      ? digits
      : digits.slice(0, 6) + '********'.slice(0, Math.min(8, digits.length - 6)) + digits.slice(14);
  const shown = focused ? digits : masked;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <label className="mb-1.5 block text-xs font-medium text-neutral-500">身份证号</label>
        <input
          value={shown}
          onChange={(e) => setRaw(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          inputMode="numeric"
          placeholder="输入 18 位身份证号"
          className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm tracking-wider tabular-nums outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="text-neutral-400">已输入 {digits.length} / 18 位</span>
          <span className={focused ? 'font-medium text-sky-600' : 'text-neutral-400'}>
            {focused ? '聚焦中：显示原始输入' : '失焦：中间 8 位已掩码'}
          </span>
        </div>
        <p className="mt-2 rounded-lg bg-neutral-100 px-3 py-2 text-center text-xs text-neutral-600">
          掩码后：{masked || '—'}
        </p>
      </div>
    </div>
  );
}
