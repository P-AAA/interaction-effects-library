import { useEffect, useRef, useState } from 'react';

const TOTAL = 10;
const R = 40;
const CIRC = 2 * Math.PI * R;

/**
 * 倒计时圆环
 * 点击开始，圆环从 10 秒倒数到 0，描边随时间缩短，结束时圆环变绿并显示完成
 */
export default function CountdownRing() {
  const [left, setLeft] = useState(TOTAL);
  const [running, setRunning] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    timer.current = window.setInterval(() => {
      setLeft((v) => {
        if (v <= 1) { setRunning(false); return 0; }
        return v - 1;
      });
    }, 1000);
    return () => { if (timer.current) window.clearInterval(timer.current); };
  }, [running]);

  const reset = () => { setRunning(false); setLeft(TOTAL); };
  const done = left === 0;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 96 96" className="h-28 w-28 -rotate-90">
          <circle cx="48" cy="48" r={R} fill="none" stroke="#e5e5e5" strokeWidth="8" />
          <circle cx="48" cy="48" r={R} fill="none" stroke={done ? '#10b981' : '#f59e0b'} strokeWidth="8" strokeLinecap="round" strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - left / TOTAL)} style={{ transition: 'stroke-dashoffset 1s linear, stroke 300ms ease' }} />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-xl font-bold text-neutral-900">{done ? '✓' : left + 's'}</span>
      </div>
      <p className="text-sm text-neutral-500">{done ? '倒计时结束' : running ? '倒计时进行中…' : '点击开始倒计时'}</p>
      <div className="flex gap-2">
        <button type="button" onClick={() => (done ? reset() : setRunning((v) => !v))} className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-amber-500">
          {done ? '重新开始' : running ? '暂停' : '开始倒计时'}
        </button>
        <button type="button" onClick={reset} className="rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-semibold text-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-amber-500">重置</button>
      </div>
    </div>
  );
}
