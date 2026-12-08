import { useState } from 'react';

/**
 * 音频均衡加载
 * 5 根均衡器柱条按不同相位起伏，像音乐播放时的波形
 */
const BARS = [0, 1, 2, 3, 4];

export default function EqualizerLoader() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .eq-bar { width: 8px; height: 12px; border-radius: 4px; background: #0ea5e9; }
        .eq.on .eq-bar { animation: eq-bounce 0.9s ease-in-out infinite; }
        @keyframes eq-bounce { 0%, 100% { height: 12px; } 50% { height: 48px; } }
      `}</style>
      <div className={`eq flex h-14 items-center gap-1.5 ${playing ? 'on' : ''}`}>
        {BARS.map((i) => (
          <span key={i} className="eq-bar" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>
      <p className="text-sm text-neutral-500">{playing ? '柱条起伏中，周期 900ms，相位差 120ms' : '均衡器已停下'}</p>
      <button
        type="button"
        onClick={() => setPlaying((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {playing ? '停止' : '开始播放'}
      </button>
    </div>
  );
}
