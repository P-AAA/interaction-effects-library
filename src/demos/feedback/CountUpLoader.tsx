import { useEffect, useRef, useState } from 'react';

/**
 * 数字滚动加载
 * 点击开始，数字从 0 滚动到 100，下方进度条同步填充
 */
export default function CountUpLoader() {
  const [value, setValue] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, []);

  const start = () => {
    if (timer.current) window.clearInterval(timer.current);
    setRunning(true);
    setValue(0);
    let p = 0;
    timer.current = window.setInterval(() => {
      p = Math.min(100, p + 1);
      setValue(p);
      if (p >= 100) {
        if (timer.current) window.clearInterval(timer.current);
        setRunning(false);
      }
    }, 25);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="w-64 text-center">
        <p className="text-5xl font-bold tabular-nums text-neutral-900">{value}%</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-neutral-200">
          <div
            className="h-full rounded-full bg-sky-500 transition-[width] duration-100 ease-linear"
            style={{ width: `${value}%` }}
          />
        </div>
        <p className="mt-3 text-sm text-neutral-500">{running ? '数字滚动中…' : value >= 100 ? '加载完成' : '点击下方按钮开始计数'}</p>
      </div>
      <button
        type="button"
        onClick={start}
        disabled={running}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500 disabled:opacity-40"
      >
        {running ? '计数中…' : '开始计数'}
      </button>
    </div>
  );
}
