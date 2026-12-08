import { useState } from 'react';

/**
 * 齿轮旋转加载
 * 大齿轮顺时针转、小齿轮逆时针转，互相啮合
 */
export default function GearLoader() {
  const [spinning, setSpinning] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .gear-cw { animation: gear-spin 2s linear infinite; transform-origin: center; transform-box: fill-box; }
        .gear-ccw { animation: gear-spin-rev 1.33s linear infinite; transform-origin: center; transform-box: fill-box; }
        .gear-cw.paused, .gear-ccw.paused { animation-play-state: paused; }
        @keyframes gear-spin { to { transform: rotate(360deg); } }
        @keyframes gear-spin-rev { to { transform: rotate(-360deg); } }
      `}</style>
      <svg className="h-24 w-32" viewBox="0 0 120 90">
        <g className={`gear-cw ${spinning ? '' : 'paused'}`} fill="#0ea5e9">
          <circle cx="38" cy="45" r="20" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <rect key={a} x="33" y="18" width="10" height="12" rx="2" transform={`rotate(${a} 38 45)`} />
          ))}
          <circle cx="38" cy="45" r="8" fill="#fff" />
        </g>
        <g className={`gear-ccw ${spinning ? '' : 'paused'}`} fill="#f59e0b">
          <circle cx="82" cy="45" r="14" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <rect key={a} x="78" y="26" width="8" height="9" rx="2" transform={`rotate(${a} 82 45)`} />
          ))}
          <circle cx="82" cy="45" r="5" fill="#fff" />
        </g>
      </svg>
      <p className="text-sm text-neutral-500">{spinning ? '大齿轮 2 秒/圈，小齿轮反向 1.33 秒/圈' : '齿轮已停下'}</p>
      <button
        type="button"
        onClick={() => setSpinning((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {spinning ? '停止' : '开始转动'}
      </button>
    </div>
  );
}
