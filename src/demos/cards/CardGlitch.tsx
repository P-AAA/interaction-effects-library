import { useState } from 'react';

/**
 * 卡片故障闪烁
 * 悬停时标题分裂成红、青两层错位残影并以 0.12s 间隔抖动，卡片边缘闪烁扫描线
 */
export default function CardGlitch() {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <style>{`
        @keyframes glitch-shift-a { 0%,100% { transform: translate(0,0); clip-path: inset(0 0 55% 0); } 25% { transform: translate(-4px,2px); clip-path: inset(10% 0 40% 0); } 50% { transform: translate(3px,-1px); clip-path: inset(45% 0 15% 0); } 75% { transform: translate(-2px,1px); clip-path: inset(70% 0 0 0); } }
        @keyframes glitch-shift-b { 0%,100% { transform: translate(0,0); clip-path: inset(55% 0 0 0); } 25% { transform: translate(4px,-2px); clip-path: inset(20% 0 55% 0); } 50% { transform: translate(-3px,1px); clip-path: inset(0 0 75% 0); } 75% { transform: translate(2px,-1px); clip-path: inset(35% 0 30% 0); } }
        @keyframes glitch-scan { 0% { top: 0; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
        .glitch-a { animation: glitch-shift-a 0.12s steps(2) infinite; }
        .glitch-b { animation: glitch-shift-b 0.12s steps(2) infinite; }
        .glitch-scan { animation: glitch-scan 0.9s linear infinite; }
      `}</style>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="relative h-44 w-64 cursor-pointer overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 p-5 text-white shadow-xl"
      >
        {hover && <div className="glitch-scan pointer-events-none absolute left-0 h-[2px] w-full bg-cyan-400/70" />}
        <div className="relative">
          <span className="text-lg font-bold">卡片故障闪烁</span>
          {hover && (
            <>
              <span aria-hidden className="glitch-a pointer-events-none absolute left-0 top-0 text-lg font-bold text-rose-500">卡片故障闪烁</span>
              <span aria-hidden className="glitch-b pointer-events-none absolute left-0 top-0 text-lg font-bold text-cyan-400">卡片故障闪烁</span>
            </>
          )}
        </div>
        <p className="mt-3 text-xs leading-5 text-neutral-400">悬停时标题分裂成红、青两层错位残影，每 0.12s 抖动一次，扫描线 0.9s 扫过卡面。</p>
        <p className="mt-6 font-mono text-[11px] text-emerald-400">ERR_0x3F // SIGNAL LOST</p>
      </div>
      <p className="text-xs text-neutral-500">{hover ? '故障闪烁中 · 抖动间隔 0.12s' : '悬停触发故障效果'}</p>
    </div>
  );
}
