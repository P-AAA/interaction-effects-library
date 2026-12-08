import { useState } from 'react';

/**
 * 扫描线加载
 * 一道亮线在卡片内从上到下循环扫描，扫过的行依次点亮
 */
const ROWS = ['正在连接服务器…', '正在校验账号…', '正在同步数据…', '正在渲染页面…'];

export default function ScanlineLoader() {
  const [scanning, setScanning] = useState(true);

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <style>{`
        .scan-line { animation: scan-move 1.6s ease-in-out infinite; }
        @keyframes scan-move { 0% { top: 0; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: calc(100% - 3px); opacity: 0; } }
      `}</style>
      <div className="relative w-72 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className={`scan-line absolute inset-x-0 h-[3px] bg-sky-500 shadow-[0_0_12px_rgba(14,165,233,0.8)] ${scanning ? '' : 'hidden'}`} />
        <div className="flex flex-col gap-3">
          {ROWS.map((row, i) => (
            <div key={row} className="flex items-center gap-2 text-sm text-neutral-600">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: scanning ? '#0ea5e9' : '#d4d4d4', opacity: scanning ? 1 - i * 0.2 : 0.5 }}
              />
              {row}
            </div>
          ))}
        </div>
      </div>
      <p className="text-sm text-neutral-500">{scanning ? '扫描线循环中，周期 1.6 秒' : '扫描已停下'}</p>
      <button
        type="button"
        onClick={() => setScanning((v) => !v)}
        className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {scanning ? '停止扫描' : '开始扫描'}
      </button>
    </div>
  );
}
