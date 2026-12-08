import { useState } from 'react';

/**
 * 字符计数输入
 * 实时显示已输入字数，接近上限变黄、到达上限变红
 */
export default function CharCountInput() {
  const MAX = 60;
  const [value, setValue] = useState('');

  const ratio = value.length / MAX;
  const color =
    value.length >= MAX ? 'text-red-500' : ratio >= 0.8 ? 'text-amber-500' : 'text-neutral-400';
  const barColor =
    value.length >= MAX ? 'bg-red-500' : ratio >= 0.8 ? 'bg-amber-500' : 'bg-sky-500';

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <textarea
          value={value}
          maxLength={MAX}
          rows={3}
          onChange={(e) => setValue(e.target.value)}
          placeholder="写点什么，最多 60 字…"
          className="w-full resize-none rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm leading-relaxed text-neutral-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />
        <div className="mt-2 flex items-center gap-2">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-neutral-100">
            <div
              className={'h-full rounded-full transition-all duration-200 ' + barColor}
              style={{ width: Math.min(100, ratio * 100) + '%' }}
            />
          </div>
          <span className={'shrink-0 text-xs font-medium tabular-nums ' + color}>
            {value.length} / {MAX}
          </span>
        </div>
      </div>
      <p className="text-xs text-neutral-500">
        {value.length >= MAX
          ? '已达上限，无法再输入'
          : ratio >= 0.8
            ? '接近上限，注意字数'
            : '实时计数，80% 后变色提醒'}
      </p>
    </div>
  );
}
