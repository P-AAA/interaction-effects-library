import { useEffect, useRef, useState } from 'react';

/**
 * 充电电池加载
 * 点击充电，电池内电量在 3 秒内从 0% 充到 100%，充满后闪电标亮起
 */
export default function BatteryLoader() {
  const [level, setLevel] = useState(0);
  const [charging, setCharging] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, []);

  const charge = () => {
    if (timer.current) window.clearInterval(timer.current);
    setCharging(true);
    setLevel(0);
    let p = 0;
    timer.current = window.setInterval(() => {
      p = Math.min(100, p + 1);
      setLevel(p);
      if (p >= 100) {
        if (timer.current) window.clearInterval(timer.current);
        setCharging(false);
      }
    }, 30);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <div className="flex items-center gap-1.5">
        <div className="relative h-12 w-28 overflow-hidden rounded-lg border-[3px] border-neutral-800 bg-white">
          <div
            className="h-full bg-emerald-500 transition-[width] duration-100 ease-linear"
            style={{ width: `${level}%` }}
          />
          <span className="absolute inset-0 grid place-items-center text-sm font-bold text-neutral-800">
            {level}%
          </span>
        </div>
        <div className="h-5 w-1.5 rounded-r bg-neutral-800" />
      </div>
      <p className="text-sm text-neutral-500">
        {charging ? '充电中…' : level >= 100 ? '已充满，闪电标亮起 ⚡' : '点击下方按钮开始充电'}
      </p>
      <button
        type="button"
        onClick={charge}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {charging ? '充电中…' : '开始充电'}
      </button>
    </div>
  );
}
