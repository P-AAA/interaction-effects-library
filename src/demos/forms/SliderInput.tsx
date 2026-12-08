import { useState } from 'react';

/**
 * 滑块输入
 * 拖动滑块改数值，填充条与数字实时同步，支持 ± 步进按钮
 */
export default function SliderInput() {
  const [value, setValue] = useState(45);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-4">
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-bold tabular-nums text-neutral-900">{value}</span>
        <span className="text-sm text-neutral-400">/ 100</span>
      </div>
      <div className="flex w-full max-w-xs items-center gap-3">
        <button
          type="button"
          aria-label="减小"
          onClick={() => setValue((v) => Math.max(0, v - 5))}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white text-sm text-neutral-700 transition hover:bg-neutral-50 active:scale-90"
        >
          −
        </button>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          aria-label="数值滑块"
          onChange={(e) => setValue(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full outline-none"
          style={{
            background:
              'linear-gradient(to right, #0ea5e9 0%, #0ea5e9 ' +
              value +
              '%, #e5e5e5 ' +
              value +
              '%, #e5e5e5 100%)',
          }}
        />
        <button
          type="button"
          aria-label="增大"
          onClick={() => setValue((v) => Math.min(100, v + 5))}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white text-sm text-neutral-700 transition hover:bg-neutral-50 active:scale-90"
        >
          ＋
        </button>
      </div>
      <p className="text-xs text-neutral-500">拖动滑块或点 ± 步进 5 · 当前 {value}%</p>
    </div>
  );
}
