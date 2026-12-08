import { useState } from 'react';

/**
 * 辐条旋转加载
 * 12 根辐条围成一圈依次明暗，像 iOS 原生加载指示器
 * 灵感：lds-spinner（uiverse.io）
 */
const SPOKES = Array.from({ length: 12 }, (_, i) => i);

export default function IosSpinnerLoader() {
  const [spinning, setSpinning] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .ios-spinner { position: relative; width: 64px; height: 64px; }
        .ios-spoke { position: absolute; left: 50%; top: 50%; width: 5px; height: 16px; margin: -8px 0 0 -2.5px; border-radius: 3px; background: #171717; transform-origin: 2.5px 32px; opacity: 0.15; }
        .ios-spinner.on .ios-spoke { animation: ios-fade 1.2s linear infinite; }
        @keyframes ios-fade { 0% { opacity: 1; } 100% { opacity: 0.15; } }
      `}</style>
      <div className={`ios-spinner ${spinning ? 'on' : ''}`}>
        {SPOKES.map((i) => (
          <span
            key={i}
            className="ios-spoke"
            style={{ transform: `rotate(${i * 30}deg) translateY(-24px)`, animationDelay: `${-1.2 + i * 0.1}s` }}
          />
        ))}
      </div>
      <p className="text-sm text-neutral-500">{spinning ? '辐条依次亮起，周期 1.2 秒' : '指示器已停下'}</p>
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
