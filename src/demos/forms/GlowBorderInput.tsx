import { useState } from 'react';

/**
 * 辉光边框输入框
 * 聚焦时渐变边框点亮并泛起彩色光晕，失焦后回到灰度
 */
export default function GlowBorderInput() {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div
        className="w-full max-w-xs rounded-xl p-[2px] transition-all duration-300"
        style={{
          background: focused
            ? 'linear-gradient(120deg, #22d3ee, #e879f9, #fbbf24)'
            : 'linear-gradient(120deg, #d4d4d4, #d4d4d4)',
          boxShadow: focused ? '0 0 24px rgba(56,189,248,0.45), 0 0 48px rgba(232,121,249,0.2)' : 'none',
          filter: focused ? 'saturate(1)' : 'saturate(0.4)',
        }}
      >
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="聚焦我，边框会发光"
          className="w-full rounded-[10px] bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
        />
      </div>
      <p className="text-xs text-neutral-500">
        {focused ? '光晕已点亮 · 青 → 品红 → 琥珀渐变，300ms 淡入' : '失焦时边框为灰度渐变，光晕收起'}
      </p>
    </div>
  );
}
