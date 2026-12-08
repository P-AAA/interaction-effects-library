import { useRef, useState } from 'react';

const MINUTES_PER_STEP = 15;
const STEPS = (24 * 60) / MINUTES_PER_STEP;

function skyFor(minutes: number) {
  if (minutes < 360) return { label: '夜晚', bg: '#1e293b', fg: '#e2e8f0', icon: '🌙' };
  if (minutes < 600) return { label: '清晨', bg: '#fb923c', fg: '#fff7ed', icon: '🌅' };
  if (minutes < 1080) return { label: '白天', bg: '#38bdf8', fg: '#f0f9ff', icon: '☀️' };
  return { label: '夜晚', bg: '#1e293b', fg: '#e2e8f0', icon: '🌙' };
}

/**
 * 时间刻度选择输入框
 * 横向拖动时间标尺，固定指针划过刻度时轻跳，顶部天空贴片随时间变色
 */
export default function TimeScrubberInput() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(36); // 09:00
  const minutes = step * MINUTES_PER_STEP;
  const hh = String(Math.floor(minutes / 60)).padStart(2, '0');
  const mm = String(minutes % 60).padStart(2, '0');
  const sky = skyFor(minutes);

  function onScroll() {
    const el = trackRef.current;
    if (!el) return;
    const pxPerStep = 24;
    const center = el.scrollLeft + el.clientWidth / 2;
    const s = Math.round((center - 160) / pxPerStep);
    setStep(Math.max(0, Math.min(STEPS - 1, s)));
  }

  function snap() {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 160 + step * 24 - el.clientWidth / 2, behavior: 'smooth' });
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div
        className="flex w-full max-w-xs items-center justify-between rounded-xl px-4 py-3 transition-colors duration-300"
        style={{ backgroundColor: sky.bg, color: sky.fg }}
      >
        <span className="text-2xl font-bold tabular-nums">
          {hh}:{mm}
        </span>
        <span className="rounded-full bg-black/20 px-2.5 py-1 text-xs">
          {sky.icon} {sky.label}
        </span>
      </div>
      <div className="relative w-full max-w-xs">
        <div className="pointer-events-none absolute left-1/2 top-0 z-10 h-full w-0.5 -translate-x-1/2 bg-sky-500" />
        <div
          ref={trackRef}
          onScroll={onScroll}
          onTouchEnd={snap}
          onMouseUp={snap}
          className="flex h-14 overflow-x-auto rounded-xl border border-neutral-200 bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="w-40 shrink-0" />
          {Array.from({ length: STEPS }, (_, i) => {
            const m = i * MINUTES_PER_STEP;
            const isHour = m % 60 === 0;
            return (
              <div key={i} className="flex w-6 shrink-0 flex-col items-center justify-end pb-2">
                <div className={isHour ? 'h-7 w-0.5 bg-neutral-700' : 'h-4 w-px bg-neutral-300'} />
                {isHour && (
                  <span className="mt-1 text-[9px] tabular-nums text-neutral-400">{String(m / 60).padStart(2, '0')}</span>
                )}
              </div>
            );
          })}
          <div className="w-40 shrink-0" />
        </div>
      </div>
      <p className="text-xs text-neutral-500">拖动时间标尺 · 每 15 分钟一格，松手 200ms 吸附到最近刻度</p>
    </div>
  );
}
