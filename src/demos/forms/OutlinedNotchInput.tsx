import { useState } from 'react';

/**
 * 缺口描边输入框
 * Material 风格描边输入框：标签上浮时顶边自动缺口让位
 */
export default function OutlinedNotchInput() {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <fieldset
        className={
          'w-full max-w-xs rounded-xl border bg-white px-3 pb-1 pt-0 transition-colors duration-200 ' +
          (focused ? 'border-2 border-sky-500' : 'border border-neutral-300')
        }
      >
        <legend
          className={
            'px-1 text-[11px] font-semibold transition-all duration-200 ' +
            (active ? 'text-sky-600' : 'text-transparent')
          }
          style={{ maxWidth: active ? 64 : 0, overflow: 'hidden', whiteSpace: 'nowrap' }}
        >
          用户名
        </legend>
        <div className="relative -mt-[18px] pb-1">
          <label
            htmlFor="notch-input"
            className={
              'pointer-events-none absolute left-0 transition-all duration-200 ' +
              (active ? '-top-[26px] text-[11px] font-semibold text-sky-600' : 'top-1.5 text-sm text-neutral-400')
            }
          >
            用户名
          </label>
          <input
            id="notch-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full bg-transparent py-1.5 text-sm text-neutral-900 outline-none"
          />
        </div>
      </fieldset>
      <p className="text-xs text-neutral-500">
        {active ? '标签已上浮进顶边缺口 · 200ms 过渡' : '聚焦或输入后，标签上浮、顶边为它留出缺口'}
      </p>
    </div>
  );
}
