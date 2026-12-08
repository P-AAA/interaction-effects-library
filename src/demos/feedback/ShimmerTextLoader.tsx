import { useState } from 'react';

/**
 * 流光文字加载
 * “加载中…” 文字带渐变流光从左向右循环扫过
 */
export default function ShimmerTextLoader() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .shimmer-text {
          background: linear-gradient(90deg, #a3a3a3 0%, #a3a3a3 40%, #0ea5e9 50%, #a3a3a3 60%, #a3a3a3 100%);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .shimmer-text.on { animation: shimmer-slide 1.8s linear infinite; }
        @keyframes shimmer-slide { from { background-position: 200% 0; } to { background-position: -200% 0; } }
      `}</style>
      <p className={`shimmer-text text-3xl font-bold ${playing ? 'on' : ''}`}>加载中…</p>
      <p className="text-sm text-neutral-500">{playing ? '流光循环扫过，周期 1.8 秒' : '流光已停下'}</p>
      <button
        type="button"
        onClick={() => setPlaying((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {playing ? '停止' : '开始流光'}
      </button>
    </div>
  );
}
