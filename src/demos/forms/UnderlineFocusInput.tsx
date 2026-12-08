import { useState } from 'react';

/**
 * 下划线聚焦输入框
 * 无边框输入框，聚焦时底部 2px 强调线从中心向两侧展开
 */
export default function UnderlineFocusInput() {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="relative w-full max-w-xs">
        <label
          htmlFor="underline-input"
          className={
            'pointer-events-none absolute left-0 transition-all duration-200 ' +
            (active ? '-top-3 text-[11px] font-semibold text-sky-600' : 'top-2.5 text-sm text-neutral-400')
          }
        >
          邮箱地址
        </label>
        <input
          id="underline-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder=""
          className="w-full border-b border-neutral-300 bg-transparent pb-2 pt-2.5 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
        />
        <span
          className="absolute bottom-0 left-0 h-0.5 w-full origin-center bg-sky-500 transition-transform duration-300 ease-[cubic-bezier(0.2,1.5,0.35,1)]"
          style={{ transform: focused ? 'scaleX(1)' : 'scaleX(0)' }}
        />
      </div>
      <p className="text-xs text-neutral-500">
        {focused ? '聚焦中 · 下划线正以 300ms 弹簧曲线展开' : value ? '已输入 ' + value.length + ' 个字符' : '点击输入框，下划线从中心向两侧生长'}
      </p>
    </div>
  );
}
