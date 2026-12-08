import { useState } from 'react';

/**
 * 流光扫过按钮
 * 悬停时一道 60px 宽的光带以 35° 斜角在 0.7s 内从左扫到右
 */
export default function ShineSweepButton() {
  const [hover, setHover] = useState(false);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <button
        type="button"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-600/30 outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
      >
        <span className="relative z-10">悬停看流光</span>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/60 to-transparent transition-all duration-700 ease-out"
          style={{
            transform: 'skewX(-20deg)',
            left: hover ? '110%' : '-30%',
          }}
        />
      </button>
      <p className="text-xs text-neutral-500">光带 35° 斜角 · 0.7s ease-out 扫过</p>
    </div>
  );
}
