import { useState } from 'react';

/**
 * 立体方块加载
 * 3D 立方体沿三轴持续旋转，六个面半透明描边，点击可暂停
 * 灵感：uiverse.io 3D 立方体 Loader
 */
export default function Cube3DLoader() {
  const [spinning, setSpinning] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .cube-scene { perspective: 400px; }
        .cube { position: relative; width: 72px; height: 72px; transform-style: preserve-3d; }
        .cube.spin { animation: cube-rotate 1.6s ease infinite; }
        .cube-face { position: absolute; inset: 0; border: 3px solid #0ea5e9; border-radius: 8px; background: rgba(14, 165, 233, 0.08); }
        .cube-face:nth-child(1) { transform: translateZ(36px); }
        .cube-face:nth-child(2) { transform: rotateY(180deg) translateZ(36px); }
        .cube-face:nth-child(3) { transform: rotateY(-90deg) translateZ(36px); }
        .cube-face:nth-child(4) { transform: rotateY(90deg) translateZ(36px); }
        .cube-face:nth-child(5) { transform: rotateX(90deg) translateZ(36px); }
        .cube-face:nth-child(6) { transform: rotateX(-90deg) translateZ(36px); }
        @keyframes cube-rotate {
          0% { transform: rotate(0deg) rotateX(0deg) rotateY(0deg); }
          50% { transform: rotate(180deg) rotateX(180deg) rotateY(180deg); }
          100% { transform: rotate(360deg) rotateX(360deg) rotateY(360deg); }
        }
      `}</style>
      <div className="cube-scene flex h-24 items-center justify-center">
        <div className={`cube ${spinning ? 'spin' : ''}`}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="cube-face" />
          ))}
        </div>
      </div>
      <p className="text-sm text-neutral-500">{spinning ? '立方体旋转中，每圈 1.6 秒' : '立方体已停下'}</p>
      <button
        type="button"
        onClick={() => setSpinning((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {spinning ? '暂停旋转' : '开始旋转'}
      </button>
    </div>
  );
}
