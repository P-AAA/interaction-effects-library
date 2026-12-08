import { useState } from 'react';

/**
 * 双滑块区间选择
 * 两个滑块分别定下限与上限，中间区间高亮，数值实时回填
 */
const MIN = 0;
const MAX = 1000;

export default function DualRangeSlider() {
  const [low, setLow] = useState(200);
  const [high, setHigh] = useState(750);

  const pct = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;
  const clampLow = (v: number) => setLow(Math.min(v, high - 50));
  const clampHigh = (v: number) => setHigh(Math.max(v, low + 50));

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="rounded-lg bg-sky-500 px-2.5 py-1 font-semibold tabular-nums text-white">¥{low}</span>
          <span className="text-xs text-neutral-400">价格区间</span>
          <span className="rounded-lg bg-sky-500 px-2.5 py-1 font-semibold tabular-nums text-white">¥{high}</span>
        </div>
        <div className="relative h-8">
          <div className="absolute top-3 h-2 w-full rounded-full bg-neutral-200" />
          <div
            className="absolute top-3 h-2 rounded-full bg-sky-500 transition-all duration-100"
            style={{ left: pct(low) + '%', width: pct(high) - pct(low) + '%' }}
          />
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={10}
            value={low}
            aria-label="最低价"
            onChange={(e) => clampLow(Number(e.target.value))}
            className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-sky-500 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow"
          />
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={10}
            value={high}
            aria-label="最高价"
            onChange={(e) => clampHigh(Number(e.target.value))}
            className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-sky-500 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow"
          />
        </div>
        <div className="mt-1 flex justify-between text-xs text-neutral-400">
          <span>¥{MIN}</span>
          <span>¥{MAX}</span>
        </div>
      </div>
      <p className="text-xs text-neutral-500">拖动两个圆点调整区间，最小间距 ¥50</p>
    </div>
  );
}
