import { useState } from 'react';

/**
 * 浮动标签输入框
 * 聚焦或有内容时标签上浮缩小到边框上方，失焦且为空时落回框内
 */
export default function FloatingLabelInput() {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const floating = focused || value.length > 0;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="relative w-full max-w-xs">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder=" "
          className={
            'w-full rounded-xl border bg-white px-3 pb-2.5 pt-5 text-sm text-neutral-900 outline-none transition ' +
            (focused
              ? 'border-sky-500 ring-2 ring-sky-200'
              : 'border-neutral-300 hover:border-neutral-400')
          }
        />
        <label
          className={
            'pointer-events-none absolute left-3 transition-all duration-200 ' +
            (floating
              ? 'top-1.5 text-[11px] font-medium ' + (focused ? 'text-sky-600' : 'text-neutral-400')
              : 'top-1/2 -translate-y-1/2 text-sm text-neutral-400')
          }
        >
          邮箱地址
        </label>
      </div>
      <p className="text-xs text-neutral-500">
        {focused ? '已聚焦 · 标签上浮' : value ? '已有内容 · 标签保持上浮' : '点击输入框，标签上浮'}
      </p>
    </div>
  );
}
