import { useState } from 'react';

/**
 * 沙漏翻转加载
 * 沙漏每 2 秒翻转 180°，沙粒随翻转上下流动
 */
export default function HourglassLoader() {
  const [running, setRunning] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .hourglass { animation: hg-flip 2s ease-in-out infinite; transform-origin: center; }
        .hourglass.paused { animation-play-state: paused; }
        @keyframes hg-flip { 0%, 45% { transform: rotate(0deg); } 55%, 100% { transform: rotate(180deg); } }
        .hg-sand { animation: hg-flow 2s ease-in-out infinite; }
        .hg-sand.paused { animation-play-state: paused; }
        @keyframes hg-flow { 0%, 45% { transform: translateY(0); opacity: 1; } 50% { opacity: 0; } 55%, 100% { transform: translateY(0); opacity: 1; } }
      `}</style>
      <svg className={`hourglass h-20 w-14 ${running ? '' : 'paused'}`} viewBox="0 0 56 80">
        <path d="M8 4 H48 L30 38 L48 76 H8 L26 38 Z" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinejoin="round" />
        <path d="M14 10 H42 L32 34 H24 Z" fill="#bae6fd" />
        <path className={`hg-sand ${running ? '' : 'paused'}`} d="M24 46 H32 L42 70 H14 Z" fill="#38bdf8" />
        <circle cx="28" cy="40" r="2" fill="#0ea5e9" />
      </svg>
      <p className="text-sm text-neutral-500">{running ? '沙漏每 2 秒翻转一次' : '沙漏已停下'}</p>
      <button
        type="button"
        onClick={() => setRunning((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {running ? '暂停' : '开始翻转'}
      </button>
    </div>
  );
}
