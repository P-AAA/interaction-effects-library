import { useRef, useState } from 'react';

const TICKS = Array.from({ length: 101 }, (_, i) => i);

/**
 * 刻度尺选择输入框
 * 横向拖动刻度尺，中央指针锁定数值，松手吸附到最近整数
 */
export default function RulerPickerInput() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(42);

  function onScroll() {
    const el = trackRef.current;
    if (!el) return;
    const pxPerUnit = 8;
    const center = el.scrollLeft + el.clientWidth / 2;
    const v = Math.round((center - 160) / pxPerUnit);
    setValue(Math.max(0, Math.min(100, v)));
  }

  function snap() {
    const el = trackRef.current;
    if (!el) return;
    const pxPerUnit = 8;
    el.scrollTo({ left: 160 + value * pxPerUnit - el.clientWidth / 2, behavior: 'smooth' });
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="text-center">
        <span className="text-3xl font-bold tabular-nums text-neutral-900">{value}</span>
        <span className="ml-1 text-xs text-neutral-400">/ 100</span>
      </div>
      <div className="relative w-full max-w-xs">
        <div className="pointer-events-none absolute left-1/2 top-0 z-10 h-full w-0.5 -translate-x-1/2 bg-sky-500" />
        <div
          ref={trackRef}
          onScroll={onScroll}
          onTouchEnd={snap}
          onMouseUp={snap}
          className="flex h-16 snap-x snap-mandatory overflow-x-auto rounded-xl border border-neutral-200 bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="w-40 shrink-0" />
          {TICKS.map((t) => (
            <div key={t} className="flex w-2 shrink-0 snap-center flex-col items-center justify-end pb-2">
              <div
                className={
                  t % 10 === 0 ? 'h-8 w-0.5 bg-neutral-700' : t % 5 === 0 ? 'h-5 w-px bg-neutral-400' : 'h-3 w-px bg-neutral-300'
                }
              />
              {t % 10 === 0 && <span className="mt-1 text-[9px] tabular-nums text-neutral-400">{t}</span>}
            </div>
          ))}
          <div className="w-40 shrink-0" />
        </div>
      </div>
      <p className="text-xs text-neutral-500">左右拖动刻度尺 · 中央蓝针对准数值，松手 200ms 平滑吸附到整数</p>
    </div>
  );
}
