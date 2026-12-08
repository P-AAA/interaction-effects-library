import { useState } from 'react';

/**
 * 环形文字加载
 * “LOADING • PLEASE WAIT •” 环形文字绕圈旋转，中心圆点同步转动
 */
export default function CircularTextLoader() {
  const [spinning, setSpinning] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .ring-text { animation: ring-spin 4s linear infinite; transform-origin: center; }
        .ring-text.paused { animation-play-state: paused; }
        @keyframes ring-spin { to { transform: rotate(360deg); } }
      `}</style>
      <svg className="h-28 w-28" viewBox="0 0 100 100">
        <defs>
          <path id="circlePath" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" fill="none" />
        </defs>
        <g className={`ring-text ${spinning ? '' : 'paused'}`}>
          <text fontSize="10.5" letterSpacing="2" fill="#525252" fontWeight="600">
            <textPath href="#circlePath">LOADING • PLEASE WAIT • </textPath>
          </text>
        </g>
        <circle cx="50" cy="50" r="6" fill="#0ea5e9" />
      </svg>
      <p className="text-sm text-neutral-500">{spinning ? '环形文字旋转中，每圈 4 秒' : '旋转已停下'}</p>
      <button
        type="button"
        onClick={() => setSpinning((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {spinning ? '停止' : '开始旋转'}
      </button>
    </div>
  );
}
