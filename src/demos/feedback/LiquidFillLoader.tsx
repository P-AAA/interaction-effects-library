import { useEffect, useRef, useState } from 'react';

/**
 * 液体填充加载
 * 圆形容器内波浪液面从底部上涨到目标水位，点击重新填充
 */
export default function LiquidFillLoader() {
  const [level, setLevel] = useState(72);
  const [filling, setFilling] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, []);

  const refill = () => {
    if (timer.current) window.clearInterval(timer.current);
    setFilling(true);
    setLevel(0);
    let p = 0;
    timer.current = window.setInterval(() => {
      p = Math.min(72, p + 2);
      setLevel(p);
      if (p >= 72) {
        if (timer.current) window.clearInterval(timer.current);
        setFilling(false);
      }
    }, 40);
  };

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .liquid-wave { animation: wave-move 1.6s linear infinite; }
        @keyframes wave-move { from { transform: translateX(0); } to { transform: translateX(-80px); } }
      `}</style>
      <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-sky-200 bg-sky-50">
        <svg
          className="liquid-wave absolute bottom-0 left-0 h-10 w-[240px]"
          style={{ bottom: `calc(${level}% - 16px)`, transition: 'bottom 120ms linear' }}
          viewBox="0 0 240 40"
          preserveAspectRatio="none"
        >
          <path
            d="M0 20 Q20 4 40 20 T80 20 T120 20 T160 20 T200 20 T240 20 V40 H0 Z"
            fill="#38bdf8"
          />
        </svg>
        <div
          className="absolute inset-x-0 bottom-0 bg-sky-400/80"
          style={{ height: `${level}%`, transition: 'height 120ms linear' }}
        />
        <span className="absolute inset-0 grid place-items-center text-lg font-bold text-neutral-800">
          {level}%
        </span>
      </div>
      <p className="text-sm text-neutral-500">{filling ? '液面上涨中…' : '液面已到达 72% 水位'}</p>
      <button
        type="button"
        onClick={refill}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        重新填充
      </button>
    </div>
  );
}
