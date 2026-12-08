import { useState } from 'react';

/**
 * 弧线描边加载
 * Material 风格圆环：弧线一边旋转一边伸缩描边
 * 灵感：uiverse.io Material 风格 progress indicator
 */
export default function MaterialArcLoader() {
  const [spinning, setSpinning] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .arc-loader { animation: arc-spin 2s linear infinite; }
        .arc-loader.paused { animation-play-state: paused; }
        .arc-loader circle { fill: none; stroke-width: 4; stroke-linecap: round; }
        .arc-loader .arc-track { stroke: #e5e5e5; }
        .arc-loader .arc-active { stroke: #0ea5e9; stroke-dasharray: 0 0 0 200 0 200; animation: arc-dash 4s ease-in-out infinite; }
        @keyframes arc-spin { to { transform: rotate(360deg); } }
        @keyframes arc-dash {
          0% { stroke-dasharray: 0 20 180 20 180 20; }
          25% { stroke-dasharray: 0 0 150 50 150 50; }
          50% { stroke-dasharray: 0 100 100 100 100 100; }
          75% { stroke-dasharray: 0 150 50 150 50 150; }
          100% { stroke-dasharray: 0 20 180 20 180 20; }
        }
      `}</style>
      <svg className={`arc-loader h-20 w-20 ${spinning ? '' : 'paused'}`} viewBox="0 0 80 80">
        <circle className="arc-track" cx="40" cy="40" r="32" />
        <circle className="arc-active" cx="40" cy="40" r="32" />
      </svg>
      <p className="text-sm text-neutral-500">{spinning ? '弧线旋转伸缩，周期 4 秒' : '弧线已停下'}</p>
      <button
        type="button"
        onClick={() => setSpinning((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {spinning ? '停止' : '开始加载'}
      </button>
    </div>
  );
}
