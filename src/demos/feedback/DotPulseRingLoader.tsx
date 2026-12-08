import { useState } from 'react';

/**
 * 圆点脉冲环加载
 * 8 个圆点围成一圈依次缩放脉冲，波浪式扩散
 * 灵感：uiverse.io dot-spinner
 */
const DOTS = Array.from({ length: 8 }, (_, i) => i);

export default function DotPulseRingLoader() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .pulse-ring { position: relative; width: 72px; height: 72px; }
        .pulse-slot { position: absolute; left: 50%; top: 50%; width: 0; height: 0; }
        .pulse-dot { display: block; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; background: #0ea5e9; opacity: 0.5; transform: scale(0); }
        .pulse-ring.on .pulse-dot { animation: dot-pulse 1s ease-in-out infinite; }
        @keyframes dot-pulse { 0%, 100% { transform: scale(0); opacity: 0.5; } 50% { transform: scale(1); opacity: 1; } }
      `}</style>
      <div className={`pulse-ring ${playing ? 'on' : ''}`}>
        {DOTS.map((i) => (
          <span
            key={i}
            className="pulse-slot"
            style={{ transform: `rotate(${i * 45}deg) translateY(-30px)` }}
          >
            <span className="pulse-dot" style={{ animationDelay: `${-0.875 + i * 0.125}s` }} />
          </span>
        ))}
      </div>
      <p className="text-sm text-neutral-500">{playing ? '圆点依次脉冲，周期 1.0 秒' : '脉冲已停下'}</p>
      <button
        type="button"
        onClick={() => setPlaying((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {playing ? '停止' : '开始脉冲'}
      </button>
    </div>
  );
}
