import { useState } from 'react';

/**
 * 刻度滑块
 * 滑块带 0 / 25 / 50 / 75 / 100 五档刻度，松开后吸附到最近刻度
 */
const MARKS = [0, 25, 50, 75, 100];

export default function MarkedSlider() {
  const [value, setValue] = useState(50);

  const snap = (v: number) => {
    const nearest = MARKS.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
    setValue(nearest);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-xs">
        <div className="mb-2 text-center">
          <span className="text-3xl font-bold tabular-nums text-neutral-900">{value}</span>
          <span className="text-sm text-neutral-400"> / 100</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          aria-label="刻度滑块"
          onChange={(e) => setValue(Number(e.target.value))}
          onPointerUp={() => snap(value)}
          onKeyUp={() => snap(value)}
          className="w-full accent-sky-500"
          style={{
            background:
              'linear-gradient(to right, #0ea5e9 0%, #0ea5e9 ' + value + '%, #e5e5e5 ' + value + '%, #e5e5e5 100%)',
            height: 8,
            borderRadius: 999,
            outline: 'none',
            appearance: 'none',
          }}
        />
        <div className="relative mt-1 h-5">
          {MARKS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setValue(m)}
              className="absolute -translate-x-1/2 text-xs tabular-nums text-neutral-400 transition hover:text-sky-600"
              style={{ left: m + '%' }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <p className="text-xs text-neutral-500">拖动后松开吸附到最近刻度，也可直接点刻度</p>
    </div>
  );
}
